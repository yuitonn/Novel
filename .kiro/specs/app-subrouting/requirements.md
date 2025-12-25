# Requirements Document

## Introduction

現在のMainApp.tsxでは、useStateによる状態ベースのビュー切り替えを行っており、サイドバーからproject/hobbit/design/novel/settingsを選択してもURLが`/app`のまま変わらない。この実装をReact
RouterのネストされたルートとOutletに移行し、URLベースのナビゲーションを実現する。

**現状の問題点:**

- ブラウザの戻る/進むボタンが効かない
- URLを共有できない
- ブックマークできない
- リロードすると初期状態に戻る

## Glossary

- **Nested Routes**: 親ルート内に子ルートを定義するReact Routerのパターン
- **Outlet**: 親ルートのレイアウト内で子ルートをレンダリングする場所を指定するコンポーネント
- **Layout Route**: 共通のレイアウト（Sidebar, Header）を持つルートグループ
- **Dynamic Segment**: URLパスの動的部分（例: `:projectId`）

## Requirements

### Requirement 1: アプリケーションレイアウトの分離

**User Story:** As a developer, I want to separate the app layout from view content, so that the sidebar and header are
shared across all app views.

#### Acceptance Criteria

1. THE AppLayout component SHALL render Sidebar and Header as shared elements
2. THE AppLayout component SHALL use Outlet to render child route content
3. WHEN navigating between app views, THE Sidebar and Header SHALL remain mounted

### Requirement 2: プロジェクト関連のルート設定

**User Story:** As a user, I want to access project views via dedicated URLs, so that I can bookmark and share specific
projects.

#### Acceptance Criteria

1. WHEN a user visits "/projects", THE Router SHALL render the project list view
2. WHEN a user selects a project, THE Router SHALL navigate to "/projects/:projectId"
3. WHEN a user visits "/projects/:projectId", THE Router SHALL render the project detail with hobbits

### Requirement 3: Hobbitビューのルート設定

**User Story:** As a user, I want to access hobbit views via dedicated URLs, so that I can navigate directly to hobbit
management.

#### Acceptance Criteria

1. WHEN a user clicks "Hobbit" in sidebar, THE Router SHALL navigate to "/projects/:projectId/hobbits"
2. WHEN a user visits "/projects/:projectId/hobbits", THE Router SHALL render the HobbitCanvas
3. WHEN a user selects a hobbit, THE Router SHALL navigate to "/projects/:projectId/hobbits/:hobbitId"

### Requirement 4: Designビューのルート設定

**User Story:** As a user, I want to access design views via dedicated URLs, so that I can work on specific designs.

#### Acceptance Criteria

1. WHEN a user clicks "Design" in sidebar, THE Router SHALL navigate to "/projects/:projectId/designs"
2. WHEN a user visits "/projects/:projectId/designs", THE Router SHALL render the DesignListView
3. WHEN a user selects a hobbit for design, THE Router SHALL navigate to "/projects/:projectId/hobbits/:hobbitId/design"

### Requirement 5: Novelビューのルート設定

**User Story:** As a user, I want to access novel views via dedicated URLs, so that I can review and manage novels.

#### Acceptance Criteria

1. WHEN a user clicks "Novel" in sidebar, THE Router SHALL navigate to "/projects/:projectId/novels"
2. WHEN a user visits "/projects/:projectId/novels", THE Router SHALL render the NovelView
3. WHEN a user selects a novel, THE Router SHALL navigate to "/projects/:projectId/novels/:novelId"

### Requirement 6: 設定ページのルート設定

**User Story:** As a user, I want to access settings via a dedicated URL, so that I can bookmark my settings page.

#### Acceptance Criteria

1. WHEN a user clicks settings in sidebar, THE Router SHALL navigate to "/settings"
2. WHEN a user visits "/settings", THE Router SHALL render the UserSettingsPage

### Requirement 7: サイドバーナビゲーションの更新

**User Story:** As a user, I want the sidebar to use URL-based navigation, so that the browser history works correctly.

#### Acceptance Criteria

1. WHEN a user clicks a menu item in Sidebar, THE Sidebar SHALL use navigate() instead of onNavigate callback
2. WHEN a user clicks a project in Sidebar, THE Sidebar SHALL navigate to "/projects/:projectId"
3. THE Sidebar SHALL highlight the current view based on the current URL path

### Requirement 8: 状態管理の移行

**User Story:** As a developer, I want to move view state to URL, so that the application state is shareable and
bookmarkable.

#### Acceptance Criteria

1. THE currentView state SHALL be derived from the current URL path
2. THE selectedProjectId state SHALL be derived from the URL parameter :projectId
3. THE selectedHobbitId state SHALL be derived from the URL parameter :hobbitId
4. THE selectedNovelId state SHALL be derived from the URL parameter :novelId

### Requirement 9: データ状態の維持

**User Story:** As a developer, I want to maintain data state (projects, hobbits, designs, novels) at the layout level,
so that data persists across navigation.

#### Acceptance Criteria

1. THE AppLayout SHALL manage projects, hobbits, designs, novels state
2. WHEN navigating between views, THE data state SHALL be preserved
3. THE child routes SHALL receive data via context or props

### Requirement 10: 既存ルートとの互換性

**User Story:** As a user, I want existing URLs to continue working, so that bookmarks and shared links don't break.

#### Acceptance Criteria

1. WHEN a user visits "/app", THE Router SHALL redirect to "/projects"
2. THE landing page ("/") SHALL remain unchanged
3. THE auth, pricing, checkout, features routes SHALL remain unchanged
