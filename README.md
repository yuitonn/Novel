# 📚 Novel

> "理想"になりたいを応援するタスク管理アプリ

学生・フリーランス向けの目標達成支援ツール。HBR（Harvard Business
Review）の理論をベースに、「未知への恐怖」を「既知の安心」に変えます。

## 🚀 クイックスタート

```bash
npm install
npm run dev
```

http://localhost:3000 でアプリが起動します。

## 🏗️ アーキテクチャ

```
Router → Layout → Feature（pages/レイヤーなし）
```

Feature-Sliced Designパターンを採用し、機能ごとにコードを整理しています。

## 📁 ディレクトリ構造

```
src/
├── 🧩 components/       # 共通UIコンポーネント
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── Modal.tsx
│   └── DeleteConfirmModal.tsx
│
├── 🎯 features/         # 機能モジュール
│   ├── app/             # アプリ本体の機能
│   │   ├── project/     # プロジェクト管理
│   │   ├── hobbit/      # タスク管理（4象限）
│   │   ├── design/      # 目標設計
│   │   ├── action/      # アクション実行
│   │   ├── novel/       # 振り返り
│   │   └── settings/    # 設定
│   │
│   ├── auth/            # 認証機能
│   │
│   └── marketing/       # マーケティング系
│       ├── landing/     # ランディングページ
│       ├── pricing/     # 料金プラン
│       ├── checkout/    # 決済
│       └── legal/       # 利用規約・プライバシー
│
├── 🔀 router/           # ルーティング
│   ├── routes/          # ルート定義
│   └── guards/          # 認証ガード
│
├── 📐 layouts/          # レイアウトコンポーネント
│   ├── AppLayout.tsx
│   ├── MarketingLayout.tsx
│   └── AuthLayout.tsx
│
├── 🪝 hooks/            # 共通カスタムフック
├── 🗄️ stores/           # Zustand状態管理
├── 📝 types/            # 型定義
└── 🎨 styles/           # グローバルスタイル
```

## 🎯 ドメイン知識

### 4象限マトリクス（Hobbit）

タスクを重要度と緊急度で4つの象限に分類：

| 象限            | 名前                    | 説明               |
| --------------- | ----------------------- | ------------------ |
| 🎨 Design       | 重要 × 緊急でない       | 目標設計・計画     |
| ⚡ Action       | 重要 × 緊急             | 今すぐやるべきこと |
| 🗑️ Hold/Delete  | 重要でない × 緊急でない | 保留・削除候補     |
| 🚀 Leave/Action | 重要でない × 緊急       | 委任・即実行       |

### 振り返りラベル（Novel）

タスク完了時に付与する6つのラベル：

| ラベル      | 意味               |
| ----------- | ------------------ |
| 🎯 達成     | 目標を達成した     |
| 💡 学んだ   | 新しい気づきを得た |
| 🔄 リトライ | 再挑戦が必要       |
| 📊 分析     | 深く分析した       |
| 🙏 感謝     | 感謝の気持ち       |
| 🏆 挑戦     | 新しい挑戦をした   |

### データモデル

```typescript
// プロジェクト
Project { id, name, do, createdAt, updatedAt }

// タスク（Hobbit）
Hobbit { id, projectId, title, description, quadrant, status, position, checkItems }

// 設計（Design）
Design { id, hobbitId, title, description, items }

// 振り返り（Novel）
Novel { id, hobbitId, designId, label, note, content }
```

## 🧩 Feature構造

各featureは以下の構造に従います：

```
feature/
├── FeatureName.tsx      # メインコンポーネント
├── index.ts             # バレルエクスポート
├── domain.ts            # 定数・設定（オプション）
├── components/          # 内部コンポーネント
│   ├── ComponentA.tsx
│   └── index.ts
└── hooks/               # カスタムフック
    └── useFeature.ts
```

## 🛠️ 技術スタック

| カテゴリ             | 技術                      |
| -------------------- | ------------------------- |
| フレームワーク       | React 18 + Vite           |
| 言語                 | TypeScript                |
| スタイリング         | Tailwind CSS              |
| サーバーステート     | SWR                       |
| クライアントステート | Zustand（UIステートのみ） |
| バックエンド         | Supabase                  |
| ルーティング         | React Router v7           |
| アイコン             | Lucide React              |
| 通知                 | Sonner                    |
| フォーム             | Zod（バリデーション）     |

## 📡 データフェッチパターン（SWR）

### 基本構造

```
src/lib/
├── supabase.ts          # Supabaseクライアント
├── supabase-helpers.ts  # API関数 & マッパー
└── swr-config.tsx       # SWR設定 & キー定義
```

### SWRキー定義

```typescript
// src/lib/swr-config.tsx
export const swrKeys = {
  projects: (userId: string) => `projects-${userId}`,
  hobbits: (projectId: string) => `hobbits-${projectId}`,
  designs: (hobbitId: string) => `designs-${hobbitId}`,
  novels: (hobbitIds: string[]) => `novels-${hobbitIds.sort().join(",")}`,
};
```

### データフェッチhookテンプレート

```typescript
// src/features/app/xxx/hooks/useXxx.ts
import { useSupabaseAuth } from "@/lib/auth-context";
import { xxxApi } from "@/lib/supabase-helpers";
import { swrKeys } from "@/lib/swr-config";
import type { Xxx } from "@/types";
import { useCallback } from "react";
import useSWR from "swr";

export const useXxx = (parentId?: string) => {
  const { user } = useSupabaseAuth();

  // データ取得
  const { data, error, isLoading, mutate } = useSWR(
    user && parentId ? swrKeys.xxx(parentId) : null,  // 条件付きフェッチ
    () => xxxApi.fetchByParentId(parentId!),
    { revalidateOnFocus: false }
  );

  // nullフォールバック
  const items = data ?? [];

  // 作成（楽観的更新）
  const createXxx = useCallback(
    async (item: Xxx) => {
      await mutate(
        async (current) => {
          const success = await xxxApi.create(item);
          if (!success) return current;
          return [...(current || []), item];
        },
        {
          optimisticData: [...items, item],
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [items, mutate]
  );

  // 更新（楽観的更新）
  const updateXxx = useCallback(
    async (id: string, updates: Partial<Xxx>) => {
      await mutate(
        async (current) => {
          const success = await xxxApi.update(id, updates);
          if (!success) return current;
          return current?.map((x) =>
            x.id === id ? { ...x, ...updates, updatedAt: Date.now() } : x
          );
        },
        {
          optimisticData: items.map((x) =>
            x.id === id ? { ...x, ...updates, updatedAt: Date.now() } : x
          ),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [items, mutate]
  );

  // 削除（楽観的更新）
  const deleteXxx = useCallback(
    async (id: string) => {
      await mutate(
        async (current) => {
          const success = await xxxApi.delete(id);
          if (!success) return current;
          return current?.filter((x) => x.id !== id);
        },
        {
          optimisticData: items.filter((x) => x.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [items, mutate]
  );

  return {
    items,
    isLoading,
    error,
    createXxx,
    updateXxx,
    deleteXxx,
    refetch: mutate,
  };
};
```

### API関数テンプレート

```typescript
// src/lib/supabase-helpers.ts に追加

// 型定義
export type DbXxx = {
  id: string;
  parent_id: string;
  name: string;
  created_at: string;
  updated_at: string;
};

// マッパー（DB → アプリ型）
export const mapDbToXxx = (row: DbXxx): Xxx => ({
  id: row.id,
  parentId: row.parent_id,
  name: row.name,
  createdAt: new Date(row.created_at).getTime(),
  updatedAt: new Date(row.updated_at).getTime(),
});

// API関数
export const xxxApi = {
  async fetchByParentId(parentId: string) {
    const { data, error } = await supabase
      .from("xxxs")
      .select("*")
      .eq("parent_id", parentId)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("取得に失敗しました");
      return null;
    }
    return (data as DbXxx[]).map(mapDbToXxx);
  },

  async create(item: Xxx) {
    const { error } = await supabase.from("xxxs").insert({
      id: item.id,
      parent_id: item.parentId,
      name: item.name,
    });

    if (error) {
      toast.error("作成に失敗しました");
      return false;
    }
    return true;
  },

  async update(id: string, updates: Partial<Xxx>) {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;

    const { error } = await supabase
      .from("xxxs")
      .update(dbUpdates)
      .eq("id", id);

    if (error) {
      toast.error("更新に失敗しました");
      return false;
    }
    return true;
  },

  async delete(id: string) {
    const { error } = await supabase.from("xxxs").delete().eq("id", id);

    if (error) {
      toast.error("削除に失敗しました");
      return false;
    }
    return true;
  },
};
```

### ステート管理の使い分け

| 種類             | 管理方法 | 例                                 |
| ---------------- | -------- | ---------------------------------- |
| サーバーステート | SWR      | projects, hobbits, designs, novels |
| UIステート       | Zustand  | sidebarOpen, selectedProjectId     |

## 🤝 コントリビュート

### 新機能の追加例

1. **featureディレクトリを作成**

```bash
mkdir -p src/features/app/new-feature/{components,hooks}
```

2. **メインコンポーネントを作成**

```tsx
// src/features/app/new-feature/NewFeature.tsx
import { useNewFeature } from './hooks/useNewFeature';
import { SomeComponent } from './components';

export function NewFeature() {
  const { data, handlers } = useNewFeature();

  return (
    <div>
      <SomeComponent data={data} {...handlers} />
    </div>
  );
}
```

3. **カスタムフックでロジックを分離**

```tsx
// src/features/app/new-feature/hooks/useNewFeature.ts
import { useState, useCallback } from 'react';

export function useNewFeature() {
  const [data, setData] = useState([]);

  const handleAction = useCallback(() => {
    // ロジック
  }, []);

  return { data, handlers: { handleAction } };
}
```

4. **バレルエクスポートを作成**

```tsx
// src/features/app/new-feature/index.ts
export { NewFeature } from './NewFeature';
```

5. **ルートに追加**

```tsx
// src/router/routes/app.tsx
import { NewFeature } from '@/features/app/new-feature';

// ルート定義に追加
{ path: 'new-feature', element: <NewFeature /> }
```

### コーディング規約

- 🎯 1ファイル150行以下を目安に分割
- 🪝 ロジックはカスタムフックに分離
- 📦 コンポーネントは`components/`に切り出し
- 🏷️ 型は明示的に定義（`type`推奨）
- 📝 JSXのセクションコメントは残す

## 📜 ライセンス

MIT License

---

**Built with ❤️ for dreamers**
