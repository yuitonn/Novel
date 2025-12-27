# 📖 API リファレンス

> **このドキュメントの目的**: 使用可能な関数・フック・定数を一覧で確認する
>
> **前提**: [README.md](./README.md) と [architecture-guide.md](./architecture-guide.md) を先に読んでください

---

## 🏗️ アーキテクチャ概要

```
┌─────────────────────────────────────────────────────────────────┐
│                    Component / Feature                          │
│  HobbitFeature, ActionFeature, DesignView など                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 呼び出し
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    データフック（SWR）                           │
│  useProjects, useHobbits, useDesigns, useNovels                 │
│  → データ取得・更新・キャッシュ管理                              │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 内部で呼び出し
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API層（Supabase）                             │
│  projectApi, hobbitApi, designApi, novelApi                     │
│  → 実際のDB操作（SELECT, INSERT, UPDATE, DELETE）               │
└─────────────────────────────────────────────────────────────────┘
```

**ポイント**: コンポーネントは直接APIを呼ばない。必ずデータフック経由で操作する。

---

## 📦 データフック

### useProjects

プロジェクトのCRUD操作を提供。

```typescript
import { useProjes } from "@/features/app/project";

const {
  projects,        // Project[] - プロジェクト一覧
  isLoading,       // boolean - ロード中か
  error,           // Error | undefined - エラー
  createProject,   // (data) => Promise<Project | null>
  updateProject,   // (id, updates) => Promise<void>
  deleteProject,   // (id) => Promise<void>
  getProjectById,  // (id) => Project | undefined
  refetch,         // () => void - 再取得
} = useProjects();
```

| 関数             | 引数                                    | 戻り値                     | 説明             |
| ---------------- | --------------------------------------- | -------------------------- | ---------------- |
| `createProject`  | `{ name: string, do: string }`          | `Promise<Project \| null>` | プロジェクト作成 |
| `updateProject`  | `id: string, updates: Partial<Project>` | `Promise<void>`            | プロジェクト更新 |
| `deleteProject`  | `id: string`                            | `Promise<void>`            | プロジェクト削除 |
| `getProjectById` | `id: string`                            | `Project \| undefined`     | IDで検索         |

---

### useHobbits

Hobbit（タスク）のCRUD操作を提供。

```typescript
import { useHobbits } from "@/features/app/hobbit";

const {
  hobbits,         // Hobbit[] - Hobbit一覧
  isLoading,       // boolean
  error,           // Error | undefined
  createHobbit,    // (hobbit, designData?) => Promise<void>
  updateHobbit,    // (id, updates) => Promise<void>
  deleteHobbit,    // (id) => Promise<void>
  getHobbitById,   // (id) => Hobbit | undefined
  refetch,         // () => void
} = useHobbits(projectId);  // projectIdが必須
```

| 関数            | 引数                                                 | 戻り値                | 説明                           |
| --------------- | ---------------------------------------------------- | --------------------- | ------------------------------ |
| `createHobbit`  | `hobbit: Hobbit, designData?: Array<{title, items}>` | `Promise<void>`       | Hobbit作成（Design同時作成可） |
| `updateHobbit`  | `id: string, updates: Partial<Hobbit>`               | `Promise<void>`       | Hobbit更新                     |
| `deleteHobbit`  | `id: string`                                         | `Promise<void>`       | Hobbit削除                     |
| `getHobbitById` | `id: string`                                         | `Hobbit \| undefined` | IDで検索                       |

---

### useDesigns

Design（設計）のCRUD操作を提供。

```typescript
import { useDesigns } from "@/features/app/design";

const {
  designs,         // Design[] - Design一覧
  isLoading,       // boolean
  error,           // Error | undefined
  createDesign,    // (design) => Promise<void>
  updateDesign,    // (id, updates) => Promise<void>
  deleteDesign,    // (id) => Promise<void>
  getDesignById,   // (id) => Design | undefined
  refetch,         // () => void
} = useDesigns(hobbitId);  // hobbitIdが必須
```

| 関数            | 引数                                   | 戻り値                | 説明       |
| --------------- | -------------------------------------- | --------------------- | ---------- |
| `createDesign`  | `design: Design`                       | `Promise<void>`       | Design作成 |
| `updateDesign`  | `id: string, updates: Partial<Design>` | `Promise<void>`       | Design更新 |
| `deleteDesign`  | `id: string`                           | `Promise<void>`       | Design削除 |
| `getDesignById` | `id: string`                           | `Design \| undefined` | IDで検索   |

---

### useNovels

Novel（振り返り）のCRUD操作を提供。

```typescript
import { useNovels } from "@/features/app/novel";

const {
  novels,          // Novel[] - Novel一覧
  isLoading,       // boolean
  error,           // Error | undefined
  createNovel,     // (novel) => Promise<void>
  updateNovel,     // (id, updates) => Promise<void>
  deleteNovel,     // (id) => Promise<void>
  getNovelById,    // (id) => Novel | undefined
  refetch,         // () => void
} = useNovels(projectId);  // projectIdが必須
```

| 関数           | 引数                                  | 戻り値               | 説明                          |
| -------------- | ------------------------------------- | -------------------- | ----------------------------- |
| `createNovel`  | `novel: Novel`                        | `Promise<void>`      | Novel作成（関連Designも削除） |
| `updateNovel`  | `id: string, updates: Partial<Novel>` | `Promise<void>`      | Novel更新                     |
| `deleteNovel`  | `id: string`                          | `Promise<void>`      | Novel削除                     |
| `getNovelById` | `id: string`                          | `Novel \| undefined` | IDで検索                      |

---

## 🎮 UIロジックフック

### useAction

Action画面のUIロジックを管理。

```typescript
import { useAction } from "@/features/app/action";

const {
  config,              // ActionAreaConfig | null - エリア設定
  isNovelModalOpen,    // boolean
  selectedDesignId,    // string | null
  completedCount,      // number - 完了タスク数
  totalCount,          // number - 全タスク数
  progressPercent,     // number - 進捗率（0-100）
  allCompleted,        // boolean - 全完了か
  handleToggleItem,    // (designId, itemId) => void
  handleComplete,      // () => void
  handleNovelComplete, // (novel) => void
  handleNovelClose,    // () => void
} = useAction({
  hobbit,              // Hobbit - 対象Hobbit
  designs,             // Design[] - 関連Design
  onUpdateDesign,      // 親から渡された更新関数
  onUpdateHobbit,      // 親から渡された更新関数
  onCreateNovel,       // 親から渡された作成関数
});
```

---

### useDesignView

Design画面のUIロジックを管理。

```typescript
import { useDesignView } from "@/features/app/design";

const {
  isFormOpen,                // boolean
  isDeleteModalOpen,         // boolean
  isMoveToActionModalOpen,   // boolean
  designToDelete,            // Design | null
  handleCreate,              // (data) => void
  handleMoveToAction,        // () => void
  handleConfirmMoveToAction, // () => void
  handleDeleteDesign,        // (design) => void
  handleConfirmDelete,       // () => void
  openForm,                  // () => void
  closeForm,                 // () => void
  closeDeleteModal,          // () => void
  closeMoveToActionModal,    // () => void
} = useDesignView({
  hobbitId,
  designs,
  onCreateDesign,
  onDeleteDesign,
  onUpdateHobbit,
});
```

---

### useDraggable

ドラッグ操作を管理。

```typescript
import { useDraggable } from "@/features/app/hobbit/hooks/useDraggable";

const { isDragging, handleMouseDown } = useDraggable({
  elementRef,        // RefObject<HTMLElement>
  onPositionChange,  // (pos, area) => void
  onDragEnd,         // () => void（オプション）
  currentArea,       // HobbitAreaType
});
```

---

### useTooltip

ツールチップ表示を管理。

```typescript
import { useTooltip } from "@/features/app/hobbit/hooks/useTooltip";

const {
  showTooltip,       // boolean
  tooltipPosition,   // { x, y } | null
  handleShowTooltip, // () => void
  handleHideTooltip, // () => void
} = useTooltip({
  elementRef,        // RefObject<HTMLElement>
  hideDelay,         // number（デフォルト: 200ms）
});
```

---

### useModalManager

複数モーダルの状態を管理。

```typescript
import { useModalManager } from "@/features/app/hobbit/hooks/useModalManager";

const {
  openModals,        // { novel, deleteConfirm, holdDelete, leaveAction }
  isAnyModalOpen,    // boolean
  openModal,         // (type) => void
  closeModal,        // (type) => void
  closeAllModals,    // () => void
} = useModalManager();

// 使用例
openModal("novel");
if (openModals.novel) { ... }
```

---

## 🗄️ グローバルステート（Zustand）

### useAppStore

UIステートのみ管理（サーバーデータはSWR）。

```typescript
import { useAppStore } from "@/stores/appStore";

const {
  sidebarOpen,         // boolean
  selectedProjectId,   // string | null
  setSidebarOpen,      // (open: boolean) => void
  toggleSidebar,       // () => void
  setSelectedProjectId,// (id: string | null) => void
} = useAppStore();
```

---

## 🧭 ナビゲーション

### useAppNavigation

ルーティング操作を提供。

```typescript
import { useAppNavigation } from "@/hooks/useAppNavigation";

const {
  goToLanding,   // () => void - "/"
  goToLogin,     // () => void - "/auth/login"
  goToSignup,    // () => void - "/auth/signup"
  goToTerms,     // () => void - "/terms"
  goToPrivacy,   // () => void - "/privacy"
  goToApp,       // () => void - "/app"
  goBack,        // (fallback?) => void - 前のページへ
} = useAppNavigation();
```

---

## 🔧 API層（Supabase）

直接使用しない。データフック内部で使用される。

### hobbitApi

```typescript
// src/lib/supabase-helpers.ts

hobbitApi.fetchByProjectId(projectId)  // SELECT * WHERE project_id = ?
hobbitApi.create(hobbit)               // INSERT
hobbitApi.update(id, updates)          // UPDATE WHERE id = ?
hobbitApi.delete(id)                   // DELETE WHERE id = ?
```

### designApi

```typescript
designApi.fetchByHobbitId(hobbitId)    // SELECT * WHERE hobbit_id = ?
designApi.create(design)               // INSERT
designApi.update(id, updates)          // UPDATE WHERE id = ?
designApi.delete(id)                   // DELETE WHERE id = ?
designApi.deleteByHobbitId(hobbitId)   // DELETE WHERE hobbit_id = ?
```

### novelApi

```typescript
novelApi.fetchByHobbitIds(hobbitIds)   // SELECT * WHERE hobbit_id IN (?)
novelApi.create(novel)                 // INSERT
novelApi.update(id, updates)           // UPDATE WHERE id = ?
novelApi.delete(id)                    // DELETE WHERE id = ?
```

### projectApi

```typescript
projectApi.fetchByUserId(userId)       // SELECT * WHERE user_id = ?
projectApi.create(userId, data)        // INSERT
projectApi.update(id, updates)         // UPDATE WHERE id = ?
projectApi.delete(id)                  // DELETE WHERE id = ?
```

---

## 🎨 ドメイン関数

### HobbitArea関連

```typescript
import {
  HOBBIT_AREAS,
  HOBBIT_AREA_POSITIONS,
  getHobbitAreaColors,
  getHobbitAreaLabel,
  getHobbitAreaFromPosition,
} from "@/domain";
```

| 関数/定数                         | 説明                       |
| --------------------------------- | -------------------------- |
| `HOBBIT_AREAS`                    | エリア設定のマスターデータ |
| `HOBBIT_AREA_POSITIONS`           | 各エリアの基準座標         |
| `getHobbitAreaColors(area)`       | エリアの色設定を取得       |
| `getHobbitAreaLabel(area)`        | エリアのラベルを取得       |
| `getHobbitAreaFromPosition(x, y)` | 座標からエリアを判定       |

### Hobbit Feature

```typescript
import {
  getHobbitDotColor,
  calculateAreaFromPosition,
  getDefaultPosition,
} from "@/features/app/hobbit/domain";
```

| 関数                        | 引数                 | 戻り値           | 説明               |
| --------------------------- | -------------------- | ---------------- | ------------------ |
| `getHobbitDotColor`         | `area, status`       | `string`         | ドットの色（HEX）  |
| `calculateAreaFromPosition` | `x, y`               | `HobbitAreaType` | 座標からエリア判定 |
| `getDefaultPosition`        | `area, index, total` | `{x, y}`         | デフォルト位置計算 |

### Action Feature

```typescript
import { getActionAreaConfig } from "@/features/app/action/domain";
```

| 関数                  | 引数           | 戻り値                     | 説明               |
| --------------------- | -------------- | -------------------------- | ------------------ |
| `getActionAreaConfig` | `area, status` | `ActionAreaConfig \| null` | Action画面用の設定 |

### Novel Feature

```typescript
import { formatDate, truncateText } from "@/features/app/novel/domain";
```

| 関数           | 引数                | 戻り値   | 説明             |
| -------------- | ------------------- | -------- | ---------------- |
| `formatDate`   | `timestamp: number` | `string` | 日付フォーマット |
| `truncateText` | `text, maxLength`   | `string` | テキスト省略     |

---

## 🔑 SWRキー

```typescript
import { swrKeys } from "@/lib/swr-config";

swrKeys.projects(userId)     // "projects-{userId}"
swrKeys.hobbits(projectId)   // "hobbits-{projectId}"
swrKeys.designs(hobbitId)    // "designs-{hobbitId}"
swrKeys.novels(hobbitIds)    // "novels-{id1},{id2},..."
```

---

## 📝 型定義

```typescript
import type {
  Project,
  Hobbit,
  Design,
  Novel,
  HobbitAreaType,
  HobbitCheckItem,
} from "@/types";
```

### HobbitAreaType

```typescript
type HobbitAreaType = "design" | "action" | "hold_delete" | "leave_action";
```

### Hobbit

```typescript
interface Hobbit {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  area: HobbitAreaType;
  hasDesign: boolean;
  isLeft: boolean;
  leftToNote?: string;
  status: "active" | "completed" | "deleted" | "released";
  position?: { x: number; y: number };
  checkItems?: HobbitCheckItem[];
  createdAt: number;
  updatedAt: number;
}
```

### Design

```typescript
interface Design {
  id: string;
  hobbitId: string;
  title: string;
  description?: string;
  items: DesignItem[];
  createdAt: number;
  updatedAt: number;
}

interface DesignItem {
  id: string;
  title: string;
  order: number;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}
```

### Novel

```typescript
interface Novel {
  id: string;
  hobbitId: string;
  designId: string;
  label: "success" | "failure" | "learning";
  note?: string;
  content?: string;
  isPublished: boolean;
  publishedAt?: number;
  createdAt: number;
  updatedAt: number;
}
```

---

## 🔗 関連ドキュメント

| ドキュメント                                                         | 内容                   |
| -------------------------------------------------------------------- | ---------------------- |
| [README.md](./README.md)                                             | 目次・クイックスタート |
| [architecture-guide.md](./architecture-guide.md)                     | 設計思想・データフロー |
| [swr-supabase-guide.md](./swr-supabase-guide.md)                     | 楽観的更新の詳細       |
| [supabase-auth-deadlock-guide.md](./supabase-auth-deadlock-guide.md) | 認証の注意点           |
