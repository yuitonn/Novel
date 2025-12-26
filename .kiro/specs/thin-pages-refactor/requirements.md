# Requirements Document

## Introduction

pages/を薄いラッパーに変更し、全てのロジックをfeatures/に移動する。Feature-Sliced
Designの原則に従い、pages/はFeatureコンポーネントを呼び出すだけの役割とする。

## Glossary

- **Page**: ルーティングのエントリーポイント。Featureを呼び出すだけの薄いラッパー
- **Feature**: ビジネスロジック、hooks呼び出し、子コンポーネント選択を含む自己完結したモジュール
- **Thin_Wrapper**: propsを渡さず、Featureコンポーネントのみを返すコンポーネント

## Requirements

### Requirement 1: HobbitsPageの薄いラッパー化

**User Story:** As a developer, I want HobbitsPage to be a thin wrapper, so that all logic is contained in
HobbitFeature.

#### Acceptance Criteria

1. THE HobbitsPage SHALL only render HobbitFeature without any props
2. THE HobbitFeature SHALL handle useParams for projectId and hobbitId
3. THE HobbitFeature SHALL handle all hooks calls (useHobbits, useDesigns, useNovels)
4. THE HobbitFeature SHALL handle navigation logic internally
5. THE HobbitFeature SHALL handle quadrant-based view selection internally

### Requirement 2: ProjectsPageの薄いラッパー化

**User Story:** As a developer, I want ProjectsPage to be a thin wrapper, so that all logic is contained in
ProjectFeature.

#### Acceptance Criteria

1. THE ProjectsPage SHALL only render ProjectFeature without any props
2. THE ProjectFeature SHALL handle useParams for projectId
3. THE ProjectFeature SHALL handle all hooks calls (useProjects, useHobbits, useNovels)
4. THE ProjectFeature SHALL handle navigation logic internally

### Requirement 3: ProjectListPageの薄いラッパー化

**User Story:** As a developer, I want ProjectListPage to be a thin wrapper, so that all logic is contained in
ProjectListFeature.

#### Acceptance Criteria

1. THE ProjectListPage SHALL only render ProjectListFeature without any props
2. THE ProjectListFeature SHALL handle useProjects hook call
3. THE ProjectListFeature SHALL handle navigation logic internally

### Requirement 4: DesignsPageの薄いラッパー化

**User Story:** As a developer, I want DesignsPage to be a thin wrapper, so that all logic is contained in
DesignFeature.

#### Acceptance Criteria

1. THE DesignsPage SHALL only render DesignFeature without any props
2. THE DesignFeature SHALL handle useParams for projectId
3. THE DesignFeature SHALL handle all hooks calls internally
4. THE DesignFeature SHALL handle navigation logic internally

### Requirement 5: NovelsPageの薄いラッパー化

**User Story:** As a developer, I want NovelsPage to be a thin wrapper, so that all logic is contained in NovelFeature.

#### Acceptance Criteria

1. THE NovelsPage SHALL only render NovelFeature without any props
2. THE NovelFeature SHALL handle useParams for projectId and novelId
3. THE NovelFeature SHALL handle all hooks calls internally
4. THE NovelFeature SHALL handle navigation logic internally
5. THE NovelFeature SHALL handle detail/list view selection internally

### Requirement 6: AppLayoutの整理

**User Story:** As a developer, I want AppLayout to have minimal logic, so that feature-specific logic is in features.

#### Acceptance Criteria

1. THE AppLayout SHALL keep only layout-related logic (Sidebar, Header, Outlet)
2. THE ProjectForm display logic SHALL be moved to a dedicated component or feature
3. THE AppLayout SHALL not call feature-specific hooks directly

### Requirement 7: index.tsの最小化

**User Story:** As a developer, I want index.ts to export only the main Feature component, so that internal
implementation is encapsulated.

#### Acceptance Criteria

1. WHEN a feature is self-contained, THE index.ts SHALL export only the main Feature component
2. THE index.ts SHALL NOT export internal components, hooks, or utilities
3. IF backward compatibility is needed, THE index.ts MAY export aliases temporarily

### Requirement 8: ビルドとテストの維持

**User Story:** As a developer, I want the refactoring to not break existing functionality.

#### Acceptance Criteria

1. WHEN refactoring is complete, THE application SHALL build without errors
2. WHEN refactoring is complete, THE existing tests SHALL pass
3. THE UI/UX SHALL remain unchanged after refactoring
