# Requirements Document

## Introduction

現在のAppLayout.tsxでは、全てのデータ状態（projects, hobbits, designs,
novels）とその操作関数が一箇所に集中している。これをカスタムフックに分離し、ロジックの再利用性と保守性を向上させる。Container/Presentationパターンではなく、React
Hooksによるモダンなアプローチを採用する。

## Glossary

- **Custom Hook**: `use`プレフィックスを持つ、ロジックを再利用可能にするReact関数
- **Colocation**: 関連するコードを近くに配置する設計原則
- **Feature Hook**: 特定のfeatureに属するカスタムフック

## Requirements

### Requirement 1: プロジェクト管理フックの作成

**User Story:** As a developer, I want project logic in a custom hook, so that I can reuse it across components.

#### Acceptance Criteria

1. THE useProjects hook SHALL manage projects state and CRUD operations
2. THE useProjects hook SHALL provide createProject, updateProject, deleteProject functions
3. THE useProjects hook SHALL be located in src/features/project/hooks/

### Requirement 2: Hobbit管理フックの作成

**User Story:** As a developer, I want hobbit logic in a custom hook, so that I can reuse it across components.

#### Acceptance Criteria

1. THE useHobbits hook SHALL manage hobbits state and CRUD operations
2. THE useHobbits hook SHALL provide createHobbit, updateHobbit, deleteHobbit functions
3. THE useHobbits hook SHALL filter hobbits by projectId
4. THE useHobbits hook SHALL be located in src/features/hobbit/hooks/

### Requirement 3: Design管理フックの作成

**User Story:** As a developer, I want design logic in a custom hook, so that I can reuse it across components.

#### Acceptance Criteria

1. THE useDesigns hook SHALL manage designs state and CRUD operations
2. THE useDesigns hook SHALL provide createDesign, updateDesign, deleteDesign functions
3. THE useDesigns hook SHALL filter designs by hobbitId
4. THE useDesigns hook SHALL be located in src/features/design/hooks/

### Requirement 4: Novel管理フックの作成

**User Story:** As a developer, I want novel logic in a custom hook, so that I can reuse it across components.

#### Acceptance Criteria

1. THE useNovels hook SHALL manage novels state and CRUD operations
2. THE useNovels hook SHALL provide createNovel, updateNovel, deleteNovel functions
3. THE useNovels hook SHALL filter novels by projectId
4. THE useNovels hook SHALL be located in src/features/novel/hooks/

### Requirement 5: グローバル状態管理の導入

**User Story:** As a developer, I want a centralized state management, so that hooks can share state across components.

#### Acceptance Criteria

1. THE application SHALL use React Context or Zustand for global state
2. THE state provider SHALL wrap the AppLayout component
3. THE custom hooks SHALL access shared state from the provider

### Requirement 6: AppLayoutの簡素化

**User Story:** As a developer, I want AppLayout to be simpler, so that it only handles layout concerns.

#### Acceptance Criteria

1. THE AppLayout SHALL delegate data management to custom hooks
2. THE AppLayout SHALL only handle layout rendering (Sidebar, Header, Outlet)
3. THE OutletContext SHALL be replaced with custom hooks in child components

### Requirement 7: 既存動作の維持

**User Story:** As a user, I want the application to work the same way, so that my workflow is not disrupted.

#### Acceptance Criteria

1. WHEN refactoring is complete, THE application SHALL build without errors
2. WHEN refactoring is complete, THE existing tests SHALL pass
3. THE UI and UX SHALL remain unchanged
