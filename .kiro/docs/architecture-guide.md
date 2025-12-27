# 🏗️ プロジェクト設計ガイド

> **このドキュメントの目的**: プロジェクトの設計思想とデータフローを理解する
>
> **前提**: [README.md](./README.md) を先に読んでください

---

## 📚 技術スタック比較

| 項目           | あなたの経験           | このプロジェクト    |
| -------------- | ---------------------- | ------------------- |
| フレームワーク | Next.js (Pages Router) | React + Vite (SPA)  |
| API通信        | Aspida                 | Supabase Client SDK |
| 状態管理       | SWR                    | SWR + Zustand       |
| ルーティング   | Next.js Pages          | React Router v7     |
| バックエンド   | 別サーバー             | Supabase (BaaS)     |

---

## 🔄 データフローの全体像

### レイヤー構造（抽象→具体）

```
┌─────────────────────────────────────────────────────────────────┐
│  1. Component / Feature                                         │
│     UI表示、ユーザー操作のハンドリング                           │
└─────────────────────────────────────────────────────────────────┘
                              │ 呼び出し
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  2. データフック（SWR）                                          │
│     データ取得・更新・キャッシュ管理・楽観的更新                  │
└─────────────────────────────────────────────────────────────────┘
                              │ 内部で呼び出し
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  3. API層（Supabase）                                            │
│     実際のDB操作（SELECT, INSERT, UPDATE, DELETE）              │
└─────────────────────────────────────────────────────────────────┘
```

### ポイント

- **コンポーネントは直接APIを呼ばない** → 必ずデータフック経由
- **データフックはSWRでキャッシュ管理** → 楽観的更新でUX向上
- **API層はSupabaseのラッパー** → snake_case ↔ camelCase変換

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
├── api/                     # API関連
│   ├── supabase.ts          # Supabaseクライアント初期化
│   └── supabaseApi.ts       # API関数（hobbitApi, designApi等）
│
├── contexts/                # Reactコンテキスト
│   └── AuthContext.tsx      # 認証コンテキスト
│
├── lib/                     # ユーティリティ
│   └── swrConfig.tsx        # SWRグローバル設定
│
└── stores/
    └── appStore.ts          # Zustand（UIステートのみ）
```

---

## 🔑 フックの種類と配置場所

| 種類           | 場所                  | 役割                       | 例                         |
| -------------- | --------------------- | -------------------------- | -------------------------- |
| データフック   | `features/xxx/hooks/` | サーバーデータの取得・更新 | useHobbits, useDesigns     |
| ロジックフック | `features/xxx/hooks/` | UIロジック、イベント処理   | useAction, useModalManager |
| 汎用フック     | `src/hooks/`          | feature横断の共通機能      | useAppNavigation           |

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
const { register, handleSubmit } = useForm<FormData>({
  resolver: zodResolver(schema),
});

// ローカルステート（カスタムフック）
const { openModals, openModal, closeModal } = useModalManager();
```

### フォーム管理のルール

このプロジェクトでは **全てのフォームは `react-hook-form` + `zod`** で管理する：

```typescript
// ✅ 正しい
const form = useForm<HobbitFormData>({
  resolver: zodResolver(hobbitSchema),
});

// ❌ 間違い: useStateでフォーム管理
const [title, setTitle] = useState("");
```

---

## 🎯 具体例: `onUpdateDesign` の流れ

ここからは具体的なコードで、上記の概念がどう実装されているか見ていきます。

### 全体の流れ

```
HobbitFeature (親)
    │
    │ useDesigns() でデータフックを呼ぶ
    │ → { designs, updateDesign } を取得
    │
    │ propsとして子に渡す
    ▼
ActionFeature (子)
    │
    │ useAction() にonUpdateDesignを渡す
    │
    │ ユーザーがチェックボックスをクリック
    ▼
useAction (ロジックフック)
    │
    │ handleToggleItem() が呼ばれる
    │ → onUpdateDesign() を呼ぶ
    ▼
useDesigns (データフック)
    │
    │ mutate() で楽観的更新
    │ → designApi.update() を呼ぶ
    ▼
designApi (API層)
    │
    │ supabase.from("designs").update()
    ▼
Supabase (DB)
```

### 1️⃣ API層: `supabaseApi.ts`

一番下のレイヤー。Supabaseと直接やり取りする。

```typescript
// src/api/supabaseApi.ts

export const designApi = {
  async update(id: string, updates: Partial<Design>) {
    const { error } = await supabase
      .from("designs")
      .update(mapDesignToDbUpdate(updates))  // camelCase → snake_case
      .eq("id", id);

    if (error) {
      toast.error("デザインの更新に失敗しました");
      return false;
    }
    return true;
  },
};
```

### 2️⃣ データフック: `useDesigns.ts`

API層をラップし、SWRでキャッシュ管理と楽観的更新を行う。

```typescript
// src/features/app/design/hooks/useDesigns.ts

export const useDesigns = (hobbitId?: string) => {
  const { data, mutate } = useSWR(
    hobbitId ? swrKeys.designs(hobbitId) : null,
    () => designApi.fetchByHobbitId(hobbitId!)
  );

  const updateDesign = useCallback(
    async (id: string, updates: Partial<Design>) => {
      await mutate(
        async (current) => {
          const success = await designApi.update(id, updates);
          if (!success) return current;
          return current?.map((d) =>
            d.id === id ? { ...d, ...updates } : d
          );
        },
        {
          optimisticData: designs.map((d) =>
            d.id === id ? { ...d, ...updates } : d
          ),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [designs, mutate]
  );

  return { designs: data ?? [], updateDesign, ... };
};
```

### 3️⃣ 親Feature: `HobbitFeature.tsx`

データフックを呼び、子コンポーネントにpropsとして渡す。

```typescript
// src/features/app/hobbit/HobbitFeature.tsx

export function HobbitFeature() {
  const { hobbitId } = useParams();

  // データフックを呼ぶ
  const { designs, updateDesign } = useDesigns(hobbitId);

  return (
    <ActionFeature
      designs={designs}
      onUpdateDesign={updateDesign}  // propsとして渡す
    />
  );
}
```

### 4️⃣ 子Feature: `ActionFeature.tsx`

propsを受け取り、ロジックフックに渡す。

```typescript
// src/features/app/action/ActionFeature.tsx

interface ActionFeatureProps {
  designs: Design[];
  onUpdateDesign: (id: string, updates: Partial<Design>) => void;
}

export function ActionFeature({ designs, onUpdateDesign }: ActionFeatureProps) {
  const { handleToggleItem } = useAction({
    designs,
    onUpdateDesign,  // ロジックフックに渡す
  });

  return <DesignCard onToggleItem={handleToggleItem} />;
}
```

### 5️⃣ ロジックフック: `useAction.ts`

UIロジックを担当。親から渡された関数を呼ぶ。

```typescript
// src/features/app/action/hooks/useAction.ts

export function useAction({ designs, onUpdateDesign }: UseActionProps) {
  const handleToggleItem = (designId: string, itemId: string) => {
    const design = designs.find((d) => d.id === designId);
    const updatedItems = design.items.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );

    // 親から渡された関数を呼ぶ
    onUpdateDesign(designId, { items: updatedItems });
  };

  return { handleToggleItem };
}
```

---

## 🤔 よくある疑問

### Q: なぜ `useAction` は `features/action/hooks` にある？

**A**: `useAction` は ActionFeature 専用のUIロジックフックだから。

- データ取得（`useDesigns`）は design feature に
- UIロジック（`useAction`）は action feature に

### Q: Aspidaとの違いは？

| Aspida                      | このプロジェクト                  |
| --------------------------- | --------------------------------- |
| 型安全なAPIクライアント生成 | Supabase SDKが型を提供            |
| `api.users.$get()`          | `supabase.from('users').select()` |

### Q: Next.js Pages Routerとの違いは？

| Next.js Pages          | React Router                  |
| ---------------------- | ----------------------------- |
| `pages/users/[id].tsx` | `routes/app.tsx` で定義       |
| `useRouter().query.id` | `useParams().id`              |
| `getServerSideProps`   | なし（SPA、クライアントのみ） |

---

## 🎯 まとめ: コードを読むときのポイント

1. **Feature.tsx** を見る → どのフックを使っているか確認
2. **hooks/useXxx.ts** を見る → データ取得 or UIロジックか判断
3. **propsの流れ** を追う → 親から子へどう渡されているか
4. **api/supabaseApi.ts** を見る → 実際のAPI呼び出し内容

---

## 🔗 次に読むドキュメント

| ドキュメント                                     | 内容                               |
| ------------------------------------------------ | ---------------------------------- |
| [api-reference.md](./api-reference.md)           | 関数・フック一覧（具体的な使い方） |
| [swr-supabase-guide.md](./swr-supabase-guide.md) | 楽観的更新の詳細解説               |
