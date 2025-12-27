# 🔐 Supabase認証デッドロック問題 完全ガイド

> **このドキュメントの目的**: 認証周りで問題が起きた時のトラブルシューティング
>
> **いつ読む**: リロード時にデータが取得できない等の問題が発生した時

---

## 📋 目次

1. [問題の概要](#-問題の概要)
2. [前提知識](#-前提知識)
3. [問題の原因](#-問題の原因)
4. [解決方法](#-解決方法)
5. [デバッグの進め方](#-デバッグの進め方)
6. [まとめ](#-まとめ)

---

## 🚨 問題の概要

### 症状

```
✅ ログイン → データ表示される
❌ ページリロード → 永遠にローディング
✅ 再ログイン → データ表示される
```

### 何が起きていたか

1. ページをリロードする
2. 認証状態は正常に復元される（ログインしている状態）
3. しかし、データベースへのリクエストが**永久にハング**する
4. 結果、ローディングが終わらない

---

## 📚 前提知識

### 1️⃣ React の StrictMode と2回実行

```tsx
// main.tsx
<React.StrictMode>
  <App />
</React.StrictMode>
```

**StrictModeとは？**

- 開発時のみ有効になるReactの機能
- コンポーネントを**2回レンダリング**する
- バグを早期発見するための仕組み

**なぜ2回実行されるの？**

```
[Auth] useEffect started     ← 1回目
[Auth] Cleanup               ← 1回目のクリーンアップ
[Auth] useEffect started     ← 2回目（本番）
```

これは**正常な動作**です。本番環境では1回だけ実行されます。

---

### 2️⃣ useEffect の基本

```tsx
useEffect(() => {
  // 🟢 マウント時に実行される処理
  console.log("コンポーネントがマウントされた");

  // 🔴 クリーンアップ関数（アンマウント時に実行）
  return () => {
    console.log("コンポーネントがアンマウントされた");
  };
}, []); // 空配列 = マウント時のみ実行
```

**ポイント**

- `[]`（空の依存配列）= コンポーネントのマウント時に1回だけ実行
- クリーンアップ関数は、コンポーネントが消える時に実行される
- StrictModeでは「マウント → クリーンアップ → 再マウント」が起きる

---

### 3️⃣ Supabase クライアントの仕組み

```tsx
// supabase.ts
export const supabase = createClient(url, key);
```

**Supabaseクライアントとは？**

- データベースとやり取りするための「窓口」
- 認証情報（セッション）を内部で管理している
- `localStorage`にセッション情報を保存している

**セッションの流れ**

```
ログイン時:
1. supabase.auth.signIn() を呼ぶ
2. Supabaseサーバーが認証
3. JWTトークン（認証情報）が返ってくる
4. localStorageに保存される

リロード時:
1. localStorageからセッションを復元
2. onAuthStateChange が発火
3. アプリが認証状態を認識
```

---

### 4️⃣ onAuthStateChange とは

```tsx
supabase.auth.onAuthStateChange((event, session) => {
  // 認証状態が変わるたびに呼ばれる
  console.log(event); // "SIGNED_IN", "SIGNED_OUT", etc.
  console.log(session); // セッション情報
});
```

**いつ発火するか？** | イベント | タイミング | |---------|-----------| | `INITIAL_SESSION` | 初期化時 | | `SIGNED_IN`
| ログイン時、リロード時（セッション復元） | | `SIGNED_OUT` | ログアウト時 | | `TOKEN_REFRESHED` | トークン更新時 |

---

### 5️⃣ RLS（Row Level Security）とは

```sql
-- Supabaseのセキュリティ機能
CREATE POLICY "Users can view own projects"
ON projects FOR SELECT
USING (auth.uid() = user_id);
```

**RLSとは？**

- 「誰がどのデータにアクセスできるか」を制御する仕組み
- `auth.uid()` = 現在ログインしているユーザーのID
- 認証されていないと、データが見えない（空配列が返る）

**重要**: APIリクエストには認証トークン（JWT）が必要！

---

### 6️⃣ SWR の基本

```tsx
const { data, isLoading } = useSWR(
  key,      // キャッシュのキー（nullだとフェッチしない）
  fetcher,  // データを取得する関数
);
```

**SWRとは？**

- データフェッチングライブラリ
- キャッシュ、再検証、エラーハンドリングを自動化
- `key`が`null`だとフェッチをスキップする

```tsx
// 例: userがいる時だけフェッチ
useSWR(
  user ? `projects-${user.id}` : null,  // userがnullならフェッチしない
  () => fetchProjects(user.id)
);
```

---

## 🔍 問題の原因

### 既知のバグ: supabase/auth-js#762

**GitHub Issue**: https://github.com/supabase/auth-js/issues/762

**バグの内容**:

> `onAuthStateChange`コールバック内でSupabase操作を行うと、後続のSupabase呼び出しが**永久にハング**する

### 問題のあったコード

```tsx
// ❌ 問題のあるコード
supabase.auth.onAuthStateChange(async (event, session) => {
  setUser(session?.user);
  setSession(session);

  if (session?.user) {
    // 🚨 ここでSupabase操作をしている！
    const profile = await supabase
      .from("users")
      .select("*")
      .eq("id", session.user.id)
      .single();

    setProfile(profile.data);
  }
});
```

### なぜハングするのか？

```
┌─────────────────────────────────────────────────────────────┐
│                    Supabase内部の仕組み                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  onAuthStateChange コールバック実行中                        │
│  ┌─────────────────────────────────────┐                   │
│  │  🔒 内部ロックを取得                 │                   │
│  │                                     │                   │
│  │  await supabase.from("users")...    │ ← ここで別の      │
│  │  ↓                                  │   Supabase操作    │
│  │  🔒 ロックを取得しようとする         │                   │
│  │  ↓                                  │                   │
│  │  💀 デッドロック！                   │ ← 永久に待機      │
│  │                                     │                   │
│  └─────────────────────────────────────┘                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**デッドロックとは？**

- 2つの処理がお互いの完了を待ち合う状態
- どちらも進めなくなる
- 結果、永久にハングする

---

## ✅ 解決方法

### 修正後のコード

```tsx
// ✅ 修正後のコード
supabase.auth.onAuthStateChange((event, session) => {
  // 同期的な処理のみ
  setUser(session?.user);
  setSession(session);
  setLoading(false);

  if (session?.user) {
    const userId = session.user.id;

    // 🎯 setTimeout で遅延実行！
    setTimeout(async () => {
      const profile = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      setProfile(profile.data);
    }, 0);
  }
});
```

### なぜ setTimeout(fn, 0) で解決するのか？

```
┌─────────────────────────────────────────────────────────────┐
│                    JavaScript イベントループ                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. onAuthStateChange コールバック実行                       │
│     ├─ setUser()                                           │
│     ├─ setSession()                                        │
│     └─ setTimeout(fn, 0) ← タスクキューに追加               │
│                                                             │
│  2. コールバック完了 → 🔓 ロック解放                         │
│                                                             │
│  3. タスクキューから fn を取り出して実行                     │
│     └─ await supabase.from("users")... ← 🔓 ロック取得OK   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**ポイント**

- `setTimeout(fn, 0)` は「今すぐ」ではなく「次のタイミング」で実行
- コールバックが完了してからSupabase操作が実行される
- ロックが解放された後なので、デッドロックが起きない

---

## 🔧 デバッグの進め方

### Step 1: 問題の切り分け

```
症状: リロードでデータが取得できない

質問1: 認証は成功しているか？
├─ YES → 認証は問題なし、データ取得の問題
└─ NO  → 認証の問題を調査

質問2: APIリクエストは送られているか？（ネットワークタブ確認）
├─ YES → サーバー側の問題（RLS等）
└─ NO  → クライアント側でハングしている
```

### Step 2: console.log でトレース

```tsx
// 各ポイントにログを追加
console.log("[Auth] useEffect started");
console.log("[Auth] onAuthStateChange:", event);
console.log("[useProjects] Fetcher called");
console.log("[useProjects] Result:", result);
```

**今回のログ分析**

```
[Auth] useEffect started
[Auth] onAuthStateChange: SIGNED_IN  ← 認証OK
[useProjects] Fetcher called         ← フェッチャー呼ばれた
（ここで止まる）                      ← ハングしている！
```

### Step 3: 直接APIを叩いてテスト

ブラウザのコンソールで直接テスト:

```javascript
// 認証なしでAPIを叩く
fetch("https://xxx.supabase.co/rest/v1/projects?select=*", {
  headers: { apikey: "your-anon-key" },
})
  .then((r) => r.json())
  .then(console.log);

// 結果: [] (空配列) → RLSで弾かれている = 認証トークンが必要
```

### Step 4: 既知のバグを検索

```
検索キーワード:
- "supabase getSession hangs"
- "supabase onAuthStateChange deadlock"
- "supabase auth-js issue"
```

---

## 📝 まとめ

### 今回学んだこと

| トピック          | 内容                                 |
| ----------------- | ------------------------------------ |
| StrictMode        | 開発時に2回実行される（正常）        |
| useEffect         | マウント時の処理とクリーンアップ     |
| onAuthStateChange | 認証状態変更のリスナー               |
| RLS               | 認証トークンがないとデータが見えない |
| デッドロック      | 2つの処理が互いを待ち合う状態        |
| setTimeout(fn, 0) | 次のイベントループで実行             |

### 覚えておくべきルール

```
🚨 onAuthStateChange 内でやってはいけないこと:
   - await supabase.from(...)
   - await supabase.auth.getSession()
   - その他のSupabase操作

✅ onAuthStateChange 内でやっていいこと:
   - setState() などの同期的な処理
   - setTimeout() で遅延実行する処理
```

### 次に同じ問題が起きたら

1. **症状を確認**: リロードでハング？認証後にハング？
2. **ログを追加**: どこで止まっているか特定
3. **ネットワーク確認**: リクエストが送られているか
4. **既知のバグを検索**: "supabase [症状] issue"
5. **onAuthStateChange内を確認**: Supabase操作していないか

---

## 🔗 参考リンク

- [supabase/auth-js#762](https://github.com/supabase/auth-js/issues/762) - 今回のバグのIssue
- [React StrictMode](https://react.dev/reference/react/StrictMode) - 公式ドキュメント
- [SWR](https://swr.vercel.app/ja) - データフェッチングライブラリ
- [Supabase RLS](https://supabase.com/docs/guides/auth/row-level-security) - Row Level Security

---

## 💡 Tips

### デバッグ用のログテンプレート

```tsx
// 認証コンテキスト
console.log("[Auth] Event:", event, "User:", session?.user?.id);

// SWRフック
console.log("[useXxx] Key:", key, "User:", user?.id);
console.log("[useXxx] Result:", data, "Error:", error);

// API関数
console.log("[API] Fetching:", endpoint);
console.log("[API] Response:", response);
```

### よくあるハマりポイント

| 症状               | 原因             | 解決策                |
| ------------------ | ---------------- | --------------------- |
| 永久にローディング | デッドロック     | setTimeout で遅延実行 |
| データが空         | RLS              | 認証トークンを確認    |
| 2回実行される      | StrictMode       | 正常（本番では1回）   |
| セッションがnull   | 初期化タイミング | loading状態を確認     |

---

_このドキュメントは `.kiro/docs/` に保存されています。_ _問題が起きた時に参照してください。_
