# Requirements Document

## Introduction

React Router
v7のベストプラクティスに基づき、ルーター構成をリファクタリングする。現在の単一ファイル構成から、コンテキスト別（Marketing/Auth/App）にルートを分割し、createBrowserRouterを使用したData
Mode構成に移行する。また、pages/層を削除し、Routerから直接Featureを呼び出す構成に変更する。

## Glossary

- **Router**: URLパスとコンポーネントのマッピングを管理するモジュール
- **Route_Config**: ルート定義オブジェクト（path, element, children等を含む）
- **Layout**: 複数ページで共有されるUI構造（Header, Sidebar, Footer等）
- **Feature**: ビジネスロジックとUIを含む機能単位のコンポーネント
- **AuthGuard**: 認証状態をチェックし、未認証ユーザーをリダイレクトするコンポーネント
- **Marketing_Context**: ランディングページ、料金、利用規約等の公開ページ群
- **Auth_Context**: ログイン、サインアップ等の認証関連ページ群
- **App_Context**: 認証済みユーザー向けのアプリケーションページ群

## Requirements

### Requirement 1: ルート設定のコンテキスト別分割

**User Story:** As a developer, I want to organize routes by context (Marketing/Auth/App), so that I can maintain and
scale the routing configuration easily.

#### Acceptance Criteria

1. THE Router SHALL define routes in separate files for each context (marketing.tsx, auth.tsx, app.tsx)
2. WHEN a new route is added, THE Router SHALL allow adding it to the appropriate context file without modifying other
   context files
3. THE Route_Config SHALL be exported as an array from each context file

### Requirement 2: createBrowserRouter使用（Data Mode）

**User Story:** As a developer, I want to use createBrowserRouter for route configuration, so that I can leverage React
Router v7's Data Mode features.

#### Acceptance Criteria

1. THE Router SHALL use createBrowserRouter to create the router instance
2. THE Router SHALL use RouterProvider to render the router
3. THE Route_Config SHALL support loader and action properties for future data fetching

### Requirement 3: レイアウトの分離

**User Story:** As a developer, I want layouts to be in a dedicated folder, so that I can clearly separate layout
components from page/feature components.

#### Acceptance Criteria

1. THE Layout components SHALL be located in src/layouts/ folder
2. WHEN AppLayout is used, THE Layout SHALL render child routes via Outlet
3. THE MarketingLayout SHALL provide common header/footer for marketing pages
4. THE AuthLayout SHALL provide minimal layout for authentication pages

### Requirement 4: pages/層の削除

**User Story:** As a developer, I want to remove the unnecessary pages/ layer, so that I can simplify the component
hierarchy.

#### Acceptance Criteria

1. THE Router SHALL import Feature components directly instead of Page wrapper components
2. WHEN pages/ folder is deleted, THE application SHALL continue to function correctly
3. THE Feature components SHALL handle all routing parameters (useParams, useLocation)

### Requirement 5: 認証ガードの実装

**User Story:** As a user, I want protected routes to redirect to login when not authenticated, so that my data is
secure.

#### Acceptance Criteria

1. WHEN an unauthenticated user accesses App_Context routes, THE AuthGuard SHALL redirect to /auth
2. WHEN an authenticated user accesses App_Context routes, THE AuthGuard SHALL render the child components
3. THE AuthGuard SHALL preserve the original URL for redirect after login

### Requirement 6: 既存機能の維持

**User Story:** As a user, I want all existing navigation and features to work after the refactoring, so that my
workflow is not disrupted.

#### Acceptance Criteria

1. WHEN navigating to any existing URL, THE Router SHALL render the correct Feature component
2. THE Router SHALL maintain all existing URL patterns (/projects, /projects/:projectId, etc.)
3. WHEN an unknown URL is accessed, THE Router SHALL redirect to the appropriate default page
