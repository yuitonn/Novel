# Requirements Document

## Introduction

現在のsrcディレクトリ構造を、モダンなReactプロジェクトのベストプラクティスに従って再編成する。`components/features`を`features`に昇格させ、Container/Presentationパターンを導入し、バレルエクスポートを整備する。既存の動作は一切変更せず、ディレクトリ構造のみをリファクタリングする。

## Glossary

- **Feature**: 機能単位でまとめられたディレクトリ。API、コンポーネント、フック、型定義を含む
- **Container**: データ取得・状態管理・ビジネスロジックを担当するコンポーネント
- **Presentation**: 純粋な表示ロジックのみを担当するコンポーネント
- **Barrel Export**: index.tsを使用して、ディレクトリの公開インターフェースを定義するパターン
- **Path Alias**: `@/`のような短縮パスでインポートを簡潔にする設定

## Requirements

### Requirement 1: featuresディレクトリの昇格

**User Story:** As a developer, I want features to be at the top level of src, so that the project structure follows
modern conventions.

#### Acceptance Criteria

1. WHEN the restructure is complete, THE src directory SHALL have a top-level `features` directory
2. WHEN a feature is moved, THE feature SHALL maintain all its existing components and functionality
3. THE features directory SHALL contain: action, design, hobbit, novel, project

### Requirement 2: バレルエクスポートの導入

**User Story:** As a developer, I want to use barrel exports, so that imports are cleaner and feature boundaries are
clear.

#### Acceptance Criteria

1. WHEN a feature directory exists, THE feature SHALL have an index.ts that exports its public interface
2. WHEN importing from a feature, THE import SHALL use the barrel export (e.g., `import { X } from '@/features/hobbit'`)
3. THE barrel export SHALL only expose components intended for external use

### Requirement 3: パスエイリアスの設定

**User Story:** As a developer, I want to use path aliases, so that imports are shorter and more readable.

#### Acceptance Criteria

1. WHEN importing from src, THE import SHALL support `@/` alias (e.g., `@/features/hobbit`)
2. WHEN tsconfig.json is updated, THE paths SHALL be configured for `@/*` to map to `src/*`
3. WHEN vite.config.ts is updated, THE resolve.alias SHALL be configured for `@` to map to `src`

### Requirement 4: 共通コンポーネントの整理

**User Story:** As a developer, I want shared components to be clearly separated, so that I know what is reusable.

#### Acceptance Criteria

1. THE src/components directory SHALL contain only shared/reusable components
2. WHEN a component is used by multiple features, THE component SHALL be in src/components
3. THE src/components/ui directory SHALL remain for design system components
4. THE src/components/common directory SHALL remain for shared business components

### Requirement 5: pagesディレクトリの維持

**User Story:** As a developer, I want page components to remain in a dedicated directory, so that routing is clear.

#### Acceptance Criteria

1. THE src/components/pages directory SHALL be moved to src/pages
2. WHEN a page component exists, THE page SHALL import from features using barrel exports
3. THE pages directory SHALL only contain route-level components

### Requirement 6: 不要ディレクトリの削除

**User Story:** As a developer, I want unused directories removed, so that the project is clean.

#### Acceptance Criteria

1. IF src/components/figma is unused, THEN THE directory SHALL be removed or consolidated
2. IF src/components/layout is unused, THEN THE directory SHALL be removed or consolidated
3. WHEN directories are removed, THE removal SHALL not break any existing functionality

### Requirement 7: インポートパスの更新

**User Story:** As a developer, I want all imports updated to use the new structure, so that the code compiles
correctly.

#### Acceptance Criteria

1. WHEN a file is moved, THE imports in that file SHALL be updated to use new paths
2. WHEN a file is moved, THE imports referencing that file SHALL be updated
3. WHEN all imports are updated, THE application SHALL build without errors
4. WHEN all imports are updated, THE existing tests SHALL pass
