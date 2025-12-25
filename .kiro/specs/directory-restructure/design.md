# Design Document: Directory Restructure

## Overview

現在のsrcディレクトリ構造を整理し、モダンなReactプロジェクトのベストプラクティスに従った構成に再編成する。過度な構造化は避け、現状のプロジェクト規模に適した最小限の変更を行う。

### 現状のディレクトリ構造

```
src/
├── components/
│   ├── common/          # 共通ビジネスコンポーネント
│   ├── features/        # 機能別コンポーネント ← 昇格対象
│   │   ├── action/
│   │   ├── design/
│   │   ├── hobbit/
│   │   ├── novel/
│   │   └── project/
│   ├── figma/           # ImageWithFallback（未使用）
│   ├── layout/          # Header, Sidebar
│   ├── pages/           # ページコンポーネント ← 移動対象
│   └── ui/              # デザインシステム
├── constants/
├── hooks/
├── router/
├── types/
└── ...
```

### 移行後のディレクトリ構造

```
src/
├── components/          # 共通UIコンポーネント（フラット配置）
│   ├── ui/              # デザインシステム（shadcn/ui）
│   ├── Header.tsx       # レイアウト
│   ├── Sidebar.tsx
│   ├── ConfirmModal.tsx # 共通モーダル
│   └── DeleteConfirmModal.tsx
├── features/            # 【昇格】機能単位のディレクトリ
│   ├── action/
│   │   ├── components/  # 機能専用コンポーネント
│   │   └── index.ts     # バレルエクスポート
│   ├── design/
│   ├── hobbit/
│   ├── novel/
│   └── project/
├── pages/               # 【移動】ルーティング対応ページ
├── hooks/               # 共通カスタムフック
├── router/              # ルーター設定
├── types/               # 共通型定義
├── constants/           # 定数
└── ...
```

## Architecture

### 変更の流れ

```mermaid
graph TD
    subgraph Before
        CF[components/features/] --> A1[action/]
        CF --> D1[design/]
        CF --> H1[hobbit/]
        CF --> N1[novel/]
        CF --> P1[project/]
        CP[components/pages/] --> Pages1[*.tsx]
    end

    subgraph After
        F[features/] --> A2[action/]
        F --> D2[design/]
        F --> H2[hobbit/]
        F --> N2[novel/]
        F --> P2[project/]
        PG[pages/] --> Pages2[*.tsx]
    end

    CF -->|移動| F
    CP -->|移動| PG
```

### パスエイリアス設定

| エイリアス       | 実際のパス         | 用途                  |
| ---------------- | ------------------ | --------------------- |
| `@/`             | `src/`             | 全てのsrc内インポート |
| `@/features/*`   | `src/features/*`   | 機能モジュール        |
| `@/components/*` | `src/components/*` | 共通コンポーネント    |
| `@/pages/*`      | `src/pages/*`      | ページコンポーネント  |

## Components and Interfaces

### バレルエクスポートの構造

各featureディレクトリにindex.tsを作成：

```typescript
// src/features/hobbit/index.ts
export { HobbitCanvas } from './components/HobbitCanvas';
export { HobbitCard } from './components/HobbitCard';
export { HobbitCheckView } from './components/HobbitCheckView';
export { HobbitDot } from './components/HobbitDot';
export { HobbitForm } from './components/HobbitForm';
export { HobbitMatrix } from './components/HobbitMatrix';
export { QuadrantGrid } from './components/QuadrantGrid';
```

### インポートパスの変更例

```typescript
// Before
import { HobbitCanvas } from '../components/features/hobbit/HobbitCanvas';
import { Header } from '../components/layout/Header';

// After
import { HobbitCanvas } from '@/features/hobbit';
import { Header } from '@/components/Header';
```

### 設定ファイルの変更

#### tsconfig.json

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

#### vite.config.ts

```typescript
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
```

## Data Models

変更なし。ディレクトリ構造のみの変更。

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system._

### Property 1: Build Success After Restructure

_For any_ file move operation, the application SHALL build without errors after all imports are updated. **Validates:
Requirements 7.3**

### Property 2: Test Suite Integrity

_For any_ file move operation, all existing tests SHALL pass after the restructure. **Validates: Requirements 7.4**

### Property 3: Import Path Resolution

_For any_ import using the `@/` alias, the import SHALL resolve to the correct file in the src directory. **Validates:
Requirements 3.1, 3.2, 3.3**

## Error Handling

### ファイル移動時の注意点

1. **循環参照の防止**: featuresは他のfeaturesを直接インポートしない
2. **未使用エクスポートの検出**: バレルエクスポートに含めるのは実際に使用されるもののみ
3. **パス解決エラー**: エイリアス設定はtsconfig.jsonとvite.config.ts両方で必要

### 削除対象の確認

- `src/components/figma/` - ImageWithFallbackは未使用（eslintルールのみで参照）
  - 削除前にeslintルールも更新が必要

## Testing Strategy

### Unit Tests

- パスエイリアスが正しく解決されるか
- バレルエクスポートから正しくインポートできるか

### Property-Based Tests

- Property 1: ビルド成功の確認（`npm run build`）
- Property 2: テストスイートの実行（`npm test`）
- Property 3: TypeScriptコンパイル成功（`tsc --noEmit`）

### Integration Tests

- 全ページが正しくレンダリングされるか
- ナビゲーションが正しく動作するか

### Testing Library

- Vitest（テストランナー）
- TypeScript compiler（型チェック）
- Vite build（ビルド確認）
