# Design Document

## Overview

リロード時にSupabaseからデータが取得できない問題の修正設計。根本原因は`onAuthStateChange`コールバック内でのSupabase操作がデッドロックを引き起こすこと。

## 問題の根本原因

### 現状の問題

```
1. ページリロード
2. onAuthStateChange が SIGNED_IN イベントを発火
3. コールバック内で fetchProfile() を呼び出し（supabase.from("users").select()）
4. Supabase内部のロックが解放されない
5. 後続の supabase.from("projects").select() がハングする
```

### 参考Issue

- [supabase/auth-js#762](https://github.com/supabase/auth-js/issues/762)
- `onAuthStateChange`内でSupabase操作を行うと、次のSupabase呼び出しが永久にハングする

## Architecture

### 修正方針

`onAuthStateChange`コールバック内でのSupabase操作を排除し、`setTimeout`で遅延実行する。

```
修正前:
onAuthStateChange → fetchProfile() → ハング

修正後:
onAuthStateChange → setUser/setSession → setTimeout → fetchProfile()
```

## Components and Interfaces

### AuthProvider 修正

```typescript
// 修正前（問題のあるコード）
supabase.auth.onAuthStateChange(async (_event, session) => {
  setSession(session);
  setUser(session?.user ?? null);

  if (session?.user) {
    // ❌ ここでSupabase操作するとハングする
    const profile = await fetchProfile(session.user.id);
    setProfile(profile);
  }
});

// 修正後
supabase.auth.onAuthStateChange((_event, session) => {
  setSession(session);
  setUser(session?.user ?? null);
  setLoading(false);

  if (session?.user) {
    // ✅ setTimeoutで遅延実行
    setTimeout(async () => {
      const profile = await fetchProfile(session.user.id);
      setProfile(profile);
    }, 0);
  }
});
```

### SWRフックの簡素化

`getSession()`や`setSession()`の呼び出しを削除し、シンプルにAPIを呼ぶだけにする。

```typescript
// 修正前
const { data } = useSWR(
  user && session ? key : null,
  async () => {
    const { data: currentSession } = await supabase.auth.getSession(); // ❌ ハングする可能性
    // ...
  }
);

// 修正後
const { data } = useSWR(
  user && session ? key : null,
  () => projectApi.fetchByUserId(user!.id) // ✅ シンプルに
);
```

## Data Models

変更なし。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system._

### Property 1: 認証状態の復元

_For any_ valid session stored in localStorage, reloading the page SHALL restore the user and session state within 3
seconds.

**Validates: Requirements 2.1, 3.1**

### Property 2: データ取得の成功

_For any_ authenticated user, SWR hooks SHALL successfully fetch data from Supabase after session restoration.

**Validates: Requirements 2.2**

## Error Handling

1. プロフィール取得失敗時: エラーログを出力し、profileをnullのままにする（アプリは継続動作）
2. セッション復元失敗時: ログインページにリダイレクト
3. タイムアウト: 5秒後にloadingをfalseにするフォールバック

## Testing Strategy

### 手動テスト

1. ログイン後にページをリロード
2. データが正常に表示されることを確認
3. コンソールにエラーがないことを確認

### 確認ポイント

- `[useProjects] Result:` にデータが表示される
- ローディングが永久に続かない
- プロフィールが正常に取得される
