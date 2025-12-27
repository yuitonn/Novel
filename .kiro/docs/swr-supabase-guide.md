# 🔄 SWR + Supabase 詳細ガイド

> **このドキュメントの目的**: データ取得・更新処理の書き方を詳しく理解する
>
> **前提**: [README.md](./README.md) と [api-reference.md](./api-reference.md) を先に読んでください

---

## 📚 用語解説

| 用語       | 意味                                                            |
| ---------- | --------------------------------------------------------------- |
| SWR        | Stale-While-Revalidate の略。Vercel製のデータフェッチライブラリ |
| キャッシュ | SWRがメモリ上に保持するデータのコピー                           |
| mutate     | キャッシュを更新する関数                                        |
| 楽観的更新 | APIレスポンスを待たずに先にUIを更新すること                     |
| revalidate | サーバーから最新データを再取得すること                          |
| fetcher    | データを取得する関数                                            |

---

## 🎯 SWRの基本構文

```typescript
const { data, error, isLoading, mutate } = useSWR(key, fetcher, options);
```

### 引数の説明

| 引数      | 型                 | 説明                                       |
| --------- | ------------------ | ------------------------------------------ |
| `key`     | `string \| null`   | キャッシュのキー。`null`だとフェッチしない |
| `fetcher` | `() => Promise<T>` | データを取得する非同期関数                 |
| `options` | `object`           | オプション設定                             |

### 戻り値の説明

| 戻り値      | 型                   | 説明                     |
| ----------- | -------------------- | ------------------------ |
| `data`      | `T \| undefined`     | 取得したデータ           |
| `error`     | `Error \| undefined` | エラーオブジェクト       |
| `isLoading` | `boolean`            | 初回ロード中かどうか     |
| `mutate`    | `function`           | キャッシュを更新する関数 |

---

## 📖 このプロ

### 1️⃣ データ取得（useSWR）

```typescript
// src/features/app/hobbit/hooks/useHobbits.ts

const { data, error, isLoading, mutate } = useSWR(
  // ↓ キー: ユーザーとセッションがある場合のみフェッチ
  user && session && projectId ? swrKeys.hobbits(projectId) : null,

  // ↓ fetcher: Supabaseからデータを取得する関数
  () => hobbitApi.fetchByProjectId(projectId!),

  // ↓ オプション
  { revalidateOnFocus: false }
);
```

#### 🔑 キーの仕組み

```typescript
// src/lib/swr-config.tsx

export const swrKeys = {
  projects: (userId: string) => `projects-${userId}`,
  hobbits: (projectId: string) => `hobbits-${projectId}`,
  designs: (hobbitId: string) => `designs-${hobbitId}`,
  novels: (hobbitIds: string[]) => `novels-${hobbitIds.sort().join(",")}`,
};

// 使用例
swrKeys.hobbits("abc123")  // → "hobbits-abc123"
```

キーが同じ = 同じキャッシュを参照する。つまり、別のコンポーネントで同じキーを使えば、データを共有できる。

#### ❓ なぜ `null` を渡す？

```typescript
user && session && projectId ? swrKeys.hobbits(projectId) : null
```

- `null` を渡すと、SWRはフェッチを実行しない
- ログイン前や、projectIdがない状態でAPIを叩かないようにする
- これを「条件付きフェッチ」と呼ぶ

---

### 2️⃣ Supabase API（fetcher の中身）

```typescript
// src/lib/supabase-helpers.ts

export const hobbitApi = {
  // 取得
  async fetchByProjectId(projectId: string) {
    const { data, error } = await supabase
      .from("hobbits")           // テーブル名
      .select("*")               // 全カラム取得
      .eq("project_id", projectId)  // WHERE project_id = ?
      .order("created_at", { ascending: false });  // ORDER BY

    if (error) {
      toast.error("タスクの取得に失敗しました");
      return null;
    }
    // DBの形式 → アプリの形式に変換
    return (data as DbHobbit[]).map(mapDbToHobbit);
  },

  // 作成
  async create(hobbit: Hobbit) {
    const { data, error } = await supabase
      .from("hobbits")
      .insert(mapHobbitToDbInsert(hobbit))  // アプリ → DB形式に変換
      .select()   // 作成したデータを返す
      .single();  // 1件だけ

    if (error) {
      toast.error("タスクの作成に失敗しました");
      return null;
    }
    return mapDbToHobbit(data as DbHobbit);
  },

  // 更新
  async update(id: string, updates: Partial<Hobbit>) {
    const { error } = await supabase
      .from("hobbits")
      .update(mapHobbitToDbUpdate(updates))  // 部分更新
      .eq("id", id);  // WHERE id = ?

    if (error) {
      toast.error("タスクの更新に失敗しました");
      return false;
    }
    return true;
  },

  // 削除
  async delete(id: string) {
    const { error } = await supabase
      .from("hobbits")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error("タスクの削除に失敗しました");
      return false;
    }
    return true;
  },
};
```

#### 🔄 データ変換（Mapper）

DBのカラム名（snake_case）とアプリの変数名（camelCase）を変換：

```typescript
// DB → アプリ
export const mapDbToHobbit = (row: DbHobbit): Hobbit => ({
  id: row.id,
  projectId: row.project_id,      // snake_case → camelCase
  title: row.title,
  description: row.description ?? undefined,  // null → undefined
  area: row.area,
  hasDesign: row.has_design,
  // ...
});

// アプリ → DB（INSERT用）
export const mapHobbitToDbInsert = (hobbit: Hobbit) => ({
  id: hobbit.id,
  project_id: hobbit.projectId,   // camelCase → snake_case
  title: hobbit.title,
  description: hobbit.description ?? null,  // undefined → null
  // ...
});
```

---

## 🚀 楽観的更新（Optimistic Update）

### ❓ 楽観的更新とは？

通常のフロー:

```
ユーザー操作 → API呼び出し → レスポンス待ち → UI更新
                              ↑
                         ここが遅い（数百ms〜数秒）
```

楽観的更新のフロー:

```
ユーザー操作 → UI即座に更新 → API呼び出し（バックグラウンド）
              ↑
         ユーザーは待たない！
```

### 📝 mutate の構文

```typescript
await mutate(
  // 第1引数: 更新関数（APIを呼んで新しいデータを返す）
  async (currentData) => {
    // 1. APIを呼ぶ
    const success = await api.update(id, updates);

    // 2. 失敗したら現在のデータをそのまま返す（ロールバック）
    if (!success) return currentData;

    // 3. 成功したら新しいデータを返す
    return currentData?.map(item =>
      item.id === id ? { ...item, ...updates } : item
    );
  },

  // 第2引数: オプション
  {
    optimisticData: newData,    // 即座にUIに反映するデータ
    rollbackOnError: true,      // エラー時は元に戻す
    revalidate: false,          // 再フェッチしない
  }
);
```

### 🎯 実際のコード解説

```typescript
// src/features/app/hobbit/hooks/useHobbits.ts

const updateHobbit = useCallback(
  async (id: string, updates: Partial<Hobbit>) => {
    await mutate(
      // ========================================
      // 更新関数（APIを呼んでキャッシュを更新）
      // ========================================
      async (current) => {
        // 1. Supabaseに更新リクエストを送信
        const success = await hobbitApi.update(id, updates);

        // 2. 失敗したら現在のデータを返す（変更なし）
        if (!success) return current;

        // 3. 成功したらキャッシュを更新して返す
        return current?.map((h) =>
          h.id === id
            ? { ...h, ...updates, updatedAt: Date.now() }  // 該当アイテムを更新
            : h  // それ以外はそのまま
        );
      },

      // ========================================
      // オプション
      // ========================================
      {
        // 楽観的更新: APIレスポンスを待たずに即座にUIを更新
        optimisticData: hobbits.map((h) =>
          h.id === id
            ? { ...h, ...updates, updatedAt: Date.now() }
            : h
        ),

        // エラー時は自動で元のデータに戻す
        rollbackOnError: true,

        // 再フェッチしない（APIレスポンスを信頼）
        revalidate: false,
      }
    );
  },
  [hobbits, mutate]
);
```

### 📊 処理の流れ（図解）

```
1. ユーザーがHobbitを更新
   ↓
2. optimisticData でUIを即座に更新
   （ユーザーには変更が反映されて見える）
   ↓
3. バックグラウンドで hobbitApi.update() を実行
   ↓
4a. 成功 → 更新関数の戻り値でキャッシュを確定
4b. 失敗 → rollbackOnError で元のデータに戻る
```

---

## 🔧 オプション詳細

### mutate のオプション

| オプション        | 型        | デフォルト | 説明                     |
| ----------------- | --------- | ---------- | ------------------------ |
| `optimisticData`  | `T`       | -          | 即座にUIに反映するデータ |
| `rollbackOnError` | `boolean` | `true`     | エラー時に元に戻すか     |
| `revalidate`      | `boolean` | `true`     | 更新後に再フェッチするか |
| `populateCache`   | `boolean` | `true`     | キャッシュを更新するか   |

### useSWR のオプション

```typescript
// src/lib/swr-config.tsx

<SWRConfig
  value={{
    revalidateOnFocus: false,    // タブ切り替え時に再フェッチしない
    revalidateOnReconnect: true, // ネット再接続時は再フェッチ
    dedupingInterval: 2000,      // 2秒間は同じリクエストを重複させない
    errorRetryCount: 3,          // エラー時は3回までリトライ
  }}
>
```

---

## 🔗 グローバル mutate

別のキャッシュを更新したい場合は `useSWRConfig` を使う：

```typescript
import { useSWRConfig } from "swr";

const { mutate: globalMutate } = useSWRConfig();

// Hobbit作成時に、関連するDesignsのキャッシュも無効化
const createHobbit = async (hobbit: Hobbit, designData?: ...) => {
  await mutate(async (current) => {
    const created = await hobbitApi.create(hobbit);

    if (designData?.length) {
      // Designsを作成
      for (const design of newDesigns) {
        await designApi.create(design);
      }

      // ↓ 別のキャッシュ（designs）を無効化して再フェッチさせる
      globalMutate(swrKeys.designs(created.id));
    }

    return [...(current || []), created];
  }, { ... });
};
```

---

## ⚠️ よくある間違い

### ❌ 間違い1: revalidate: true のまま

```typescript
// ❌ 楽観的更新の意味がなくなる
await mutate(async () => { ... }, {
  optimisticData: newData,
  revalidate: true,  // 更新後にまた全件取得してしまう
});
```

### ❌ 間違い2: optimisticData を忘れる

```typescript
// ❌ APIレスポンスまでUIが更新されない
await mutate(async () => { ... }, {
  rollbackOnError: true,
  // optimisticData がない！
});
```

### ❌ 間違い3: 更新関数で current を返さない

```typescript
// ❌ エラー時にキャッシュが undefined になる
await mutate(async (current) => {
  const success = await api.update(id, updates);
  if (!success) return;  // undefined を返してしまう
  return newData;
}, { ... });

// ✅ 正しい
await mutate(async (current) => {
  const success = await api.update(id, updates);
  if (!success) return current;  // 元のデータを返す
  return newData;
}, { ... });
```

---

## 📋 パターン別コード例

### 作成（Create）

```typescript
const createHobbit = async (hobbit: Hobbit) => {
  await mutate(
    async (current) => {
      const created = await hobbitApi.create(hobbit);
      if (!created) return current;
      return [...(current || []), created];  // 末尾に追加
    },
    {
      optimisticData: [...hobbits, hobbit],
      rollbackOnError: true,
      revalidate: false,
    }
  );
};
```

### 更新（Update）

```typescript
const updateHobbit = async (id: string, updates: Partial<Hobbit>) => {
  await mutate(
    async (current) => {
      const success = await hobbitApi.update(id, updates);
      if (!success) return current;
      return current?.map((h) =>
        h.id === id ? { ...h, ...updates } : h
      );
    },
    {
      optimisticData: hobbits.map((h) =>
        h.id === id ? { ...h, ...updates } : h
      ),
      rollbackOnError: true,
      revalidate: false,
    }
  );
};
```

### 削除（Delete）

```typescript
const deleteHobbit = async (id: string) => {
  await mutate(
    async (current) => {
      const success = await hobbitApi.delete(id);
      if (!success) return current;
      return current?.filter((h) => h.id !== id);  // 該当を除外
    },
    {
      optimisticData: hobbits.filter((h) => h.id !== id),
      rollbackOnError: true,
      revalidate: false,
    }
  );
};
```

---

## 🔗 参考リンク

- [SWR 公式ドキュメント](https://swr.vercel.app/ja)
- [SWR Mutation](https://swr.vercel.app/ja/docs/mutation)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
