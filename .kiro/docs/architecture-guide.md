# 🏗️ プロジェクト設計ガイド

> **このドキュメントの目的**: プロジェクトの設計思想とデータフローを理解する
>
> **前提**: [README.md](./README.md) を先に読んでください

---

## 📚 技術スタック比較

| 項目           |        Next型         | このプロジェクト    |
| -------------- | ---------------------- | ------------------- |
| フレームワーク | Next.js (Pages Router) | React + Vite (SPA)  |
| API通信        | Aspida                 | Supabase Client SDK |
| 状態管理       | SWR                    | SWR + Zustand       |
| ルーティング   | Next.js Pages          | React Router v7     |
| バックエンド   | 別サーバー             | Supabase (BaaS)     |

---

## 🔄 データフローの全体像

```
┌─────────────────────────────────────────────────────────────────┐
│                         Router                                   │
│  /projects/:projectId/hobbits/:hobbitId                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    HobbitFeature.tsx                             │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ useHobbits(projectId)  → SWR → supabase.from('hobbits')    ││
│  │ useDesigns(hobbitId)   → SWR → supabase.from('designs')    ││
│  │ useNovels(projectId)   → SWR → supabase.from('novels')     ││
│  └─────────────────────────────────────────────────────────────┘│
│                              │                                   │
│              props経由で子コンポーネントに渡す                    │
│                              ▼                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ <ActionFeature                                              ││
│  │   designs={designs}                                         ││
│  │   onUpdateDesign={updateDesign}  ← useDesignsから取得       ││
│  │   onUpdateHobbit={...}                                      ││
│  │ />                                                          ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 具体例: `onUpdateDesign` の流れ

### 1️⃣ 定義場所: `useDesigns` フック

```typescript
// src/features/app/design/hooks/useDesigns.ts

export const useDesigns = (hobbitId?: string) => {
  // SWRでデータ取得
  const { data, mutate } = useSWR(
    hobbitId ? swrKeys.designs(hobbitId) : null,  // キー
    () => designApi.fetchByHobbitId(hobbitId!)    // fetcher
  );

  // 更新関数
  const updateDesign = useCallback(
    async (id: string, updates: Partial<Design>) => {
      await mutate(
        async (current) => {
          // Supabaseに更新リクエスト
          await designApi.update(id, updates);
          // ローカルキャッシュも更新
          return current?.map((d) =>
            d.id === id ? { ...d, ...updates } : d
          );
        },
        {
          optimisticData: designs.map(...),  // 楽観的更新
          rollbackOnError: true,              // エラー時ロールバック
        }
      );
    },
    [designs, mutate]
  );

  return { designs, updateDesign, ... };
};
```

### 2️⃣ 親コンポーネントで呼び出し

```typescript
// src/features/app/hobbit/HobbitFeature.tsx

export function HobbitFeature() {
  const { projectId, hobbitId } = useParams();

  // ここでフックを呼ぶ！
  const { designs, updateDesign } = useDesigns(hobbitId);

  return (
    <ActionFeature
      designs={designs}
      onUpdateDesign={updateDesign}  // propsとして渡す
    />
  );
}
```

### 3️⃣ 子コンポーネントで使用

```typescript
// src/features/app/action/ActionFeature.tsx

interface ActionFeatureProps {
  designs: Design[];
  onUpdateDesign: (id: string, updates: Partial<Design>) => void;
}

export function ActionFeature({ designs, onUpdateDesign }: ActionFeatureProps) {
  // useActionフックに渡す
  const { handleToggleItem } = useAction({
    designs,
    onUpdateDesign,  // ここで渡す
  });

  return <DesignCard onToggleItem={handleToggleItem} />;
}
```

### 4️⃣ ロジックフックで実際に呼ぶ

```typescript
// src/features/app/action/hooks/useAction.ts

export function useAction({ designs, onUpdateDesign }: UseActionProps) {
  const handleToggleItem = (designId: string, itemId: string) => {
    const design = designs.find((d) => d.id === designId);
    const updatedItems = design.items.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );

    // ここで親から渡された関数を呼ぶ！
    onUpdateDesign(designId, { items: updatedItems });
  };

  return { handleToggleItem };
}
```

---

## 📁 ディレクトリ構成と役割

```
src/
├── features/           # 機能単位のモジュール
│   └── app/
│       ├── hobbit/
│       │   ├── HobbitFeature.tsx    # 🎯 エントリーポイント（フック呼び出し）
│       │   ├── components/          # UIコンポーネント
│       │   ├── hooks/
│       │   │   └── useHobbits.ts    # 📦 データ取得・更新（SWR）
│       │   └── domain.ts            # 🧮 純粋なビジネスロジック
│       │
│       ├── action/
│       │   ├── ActionFeature.tsx    # propsを受け取る子Feature
│       │   └── hooks/
│       │       └── useAction.ts     # 🎮 UIロジック（状態管理）
│       │
│       └── design/
│           └── hooks/
│               └── useDesigns.ts    # 📦 データ取得・更新（SWR）
│
├── lib/
│   ├── supabase.ts          # Supabaseクライアント
│   ├── supabase-helpers.ts  # API関数（designApi, hobbitApi等）
│   └── swr-config.tsx       # SWRグローバル設定
│
└── stores/
    └── appStore.ts          # Zustand（UIステートのみ）
```

---

## 🔑 フックの種類と配置場所

### 1. データフック（SWR）

**場所**: `features/xxx/hooks/useXxx.ts` **役割**: サーバーデータの取得・更新・キャッシュ管理

```typescript
// useDesigns, useHobbits, useNovels, useProjects
// → Supabaseとの通信、楽観的更新、キャッシュ管理
```

### 2. ロジックフック

**場所**: `features/xxx/hooks/useXxx.ts` **役割**: UIロジック、状態管理、イベントハンドラ

```typescript
// useAction, useModalManager, useDraggable, useTooltip
// → ローカルstate、計算ロジック、イベント処理
```

### 3. 汎用フック

**場所**: `src/hooks/` **役割**: 複数featureで共有するユーティリティ

```typescript
// useAppNavigation（ルーティング）
// → feature横断で使う共通機能
```

---

## 🤔 よくある疑問

### Q: なぜ `useAction` は `features/action/hooks` にある？

**A**: `useAction` は ActionFeature 専用のUIロジックフックだから。

- データ取得（`useDesigns`）は design feature に
- UIロジック（`useAction`）は action feature に
- 汎用ロジック（`useDraggable`）は hobbit feature に（今回のリファクタで作成）

### Q: Aspidaとの違いは？

| Aspida                      | このプロジェクト                  |
| --------------------------- | --------------------------------- |
| 型安全なAPIクライアント生成 | Supabase SDKが型を提供            |
| `api.users.$get()`          | `supabase.from('users').select()` |
| OpenAPI/Swagger連携         | Supabase型定義ファイル            |

### Q: Next.js Pages Routerとの違いは？

| Next.js Pages              | React Router                  |
| -------------------------- | ----------------------------- |
| `pages/users/[id].tsx`     | `routes/app.tsx` で定義       |
| `useRouter().query.id`     | `useParams().id`              |
| `getServerSideProps`       | なし（SPA、クライアントのみ） |
| ファイルベースルーティング | 設定ベースルーティング        |

---

## 🔄 SWRの楽観的更新パターン

```typescript
const updateDesign = async (id: string, updates: Partial<Design>) => {
  await mutate(
    // 1. 実際のAPI呼び出し
    async (current) => {
      const success = await designApi.update(id, updates);
      if (!success) return current;  // 失敗時は元に戻す
      return current?.map((d) => d.id === id ? { ...d, ...updates } : d);
    },
    {
      // 2. 楽観的更新（即座にUIに反映）
      optimisticData: designs.map((d) =>
        d.id === id ? { ...d, ...updates } : d
      ),
      // 3. エラー時は自動ロールバック
      rollbackOnError: true,
      // 4. 再検証しない（APIレスポンスを信頼）
      revalidate: false,
    }
  );
};
```

**メリット**:

- ユーザーは即座に変更を確認できる
- ネットワーク遅延を感じない
- エラー時は自動で元に戻る

---

## 📊 状態管理の使い分け

| 種類             | 技術                      | 用途                               |
| ---------------- | ------------------------- | ---------------------------------- |
| サーバーステート | SWR                       | DB上のデータ（hobbits, designs等） |
| UIステート       | Zustand                   | サイドバー開閉、選択中のID等       |
| フォームステート | react-hook-form + zod     | フォーム入力・バリデーション       |
| ローカルステート | useState / カスタムフック | モーダル開閉、一時的なUI状態       |

```typescript
// サーバーステート（SWR）
const { designs } = useDesigns(hobbitId);

// UIステート（Zustand）
const { sidebarOpen } = useAppStore();

// フォームステート（react-hook-form + zod）
const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
  resolver: zodResolver(schema),
});

// ローカルステート（カスタムフック）
const { openModals, openModal, closeModal } = useModalManager();
```

### フォーム管理のルール

このプロジェクトでは **全てのフォームは `react-hook-form` + `zod`** で管理する：

```typescript
// ✅ 正しい: react-hook-form + zod
const form = useForm<HobbitFormData>({
  resolver: zodResolver(hobbitSchema),
  defaultValues: { title: "", description: "" },
});

// ❌ 間違い: useStateでフォーム管理
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
```

**メリット:**

- 型安全なバリデーション
- 一貫したエラーハンドリング
- パフォーマンス最適化（再レンダリング最小化）

---

## 🎯 まとめ: コードを読むときのポイント

1. **Feature.tsx** を見る → どのフックを使っているか確認
2. **hooks/useXxx.ts** を見る → データ取得 or UIロジックか判断
3. **propsの流れ** を追う → 親から子へどう渡されているか
4. **supabase-helpers.ts** を見る → 実際のAPI呼び出し内容

---

## 🔗 次に読むドキュメント

| ドキュメント                                     | 内容                               |
| ------------------------------------------------ | ---------------------------------- |
| [api-reference.md](./api-reference.md)           | 関数・フック一覧（具体的な使い方） |
| [swr-supabase-guide.md](./swr-supabase-guide.md) | 楽観的更新の詳細解説               |
