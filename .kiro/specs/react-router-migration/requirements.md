# Requirements Document

## Introduction

現在のApp.tsxでは、useStateによる状態ベースのルーティングを行っており、12種類のAppStateをif文で切り替えている。この実装をReact
Router
v7に移行し、URLベースのナビゲーションを実現する。デザインや既存の動作は一切変更せず、内部構造のみをリファクタリングする。

React Router v7を選択する理由：

- 2024年11月にRemixと統合された最新バージョン（2025年12月時点でv7.11.0）
- v6からの破壊的変更なし（スムーズな移行）
- React 18/19両対応
- 将来的なSSR/プリレンダリング対応の基盤

## Glossary

- **Router**: React Router v7のBrowserRouterコンポーネント。URLとコンポーネントのマッピングを管理する
- **Route**: 特定のURLパスに対応するコンポーネントを定義する設定
- **Navigate**: プログラム的なページ遷移を行うためのコンポーネント/フック
- **AppState**: 現在のApp.tsxで使用されている画面状態の型（landing, auth, pricing等）
- **ProtectedRoute**: 認証状態に応じてアクセスを制御するラッパーコンポーネント

## Requirements

### Requirement 1: React Routerのインストールと基本設定

**User Story:** As a developer, I want to install React Router and configure the basic routing structure, so that the
application can handle URL-based navigation.

#### Acceptance Criteria

1. WHEN the application starts, THE Router SHALL wrap the entire application with BrowserRouter
2. WHEN React Router is installed, THE package.json SHALL include react-router as a dependency
   (v7以降はreact-router-domではなくreact-routerを使用)
3. THE Router SHALL define routes for all 12 existing AppState values

### Requirement 2: ランディングページのルート設定

**User Story:** As a user, I want to access the landing page via the root URL, so that I can see the main entry point of
the application.

#### Acceptance Criteria

1. WHEN a user visits "/", THE Router SHALL render the LandingPage component
2. WHEN a user clicks "Get Started" on LandingPage, THE Router SHALL navigate to "/auth" with signup mode
3. WHEN a user clicks "Login" on LandingPage, THE Router SHALL navigate to "/auth" with login mode
4. WHEN a user clicks a feature link, THE Router SHALL navigate to "/features/{feature-name}"

### Requirement 3: 認証ページのルート設定

**User Story:** As a user, I want to access the authentication page via a dedicated URL, so that I can login or signup.

#### Acceptance Criteria

1. WHEN a user visits "/auth", THE Router SHALL render the AuthPage component
2. WHEN the URL contains a query parameter "mode=login", THE AuthPage SHALL display the login form
3. WHEN the URL contains a query parameter "mode=signup", THE AuthPage SHALL display the signup form
4. WHEN a user completes login, THE Router SHALL navigate to "/app"
5. WHEN a user completes signup, THE Router SHALL navigate to "/pricing"
6. WHEN a user clicks back, THE Router SHALL navigate to "/"

### Requirement 4: 料金プランページのルート設定

**User Story:** As a user, I want to access the pricing page via a dedicated URL, so that I can select a subscription
plan.

#### Acceptance Criteria

1. WHEN a user visits "/pricing", THE Router SHALL render the PricingPage component
2. WHEN a user selects a plan with card payment, THE Router SHALL navigate to "/checkout" with plan information
3. WHEN a user selects a plan with PayPay payment, THE Router SHALL navigate to "/checkout/paypay" with plan information
4. WHEN a user clicks back, THE Router SHALL navigate to "/"

### Requirement 5: チェックアウトページのルート設定

**User Story:** As a user, I want to access the checkout page via a dedicated URL, so that I can complete my purchase.

#### Acceptance Criteria

1. WHEN a user visits "/checkout", THE Router SHALL render the CheckoutPage component
2. WHEN a user visits "/checkout/paypay", THE Router SHALL render the PayPayCheckoutPage component
3. WHEN the URL contains a query parameter "plan=monthly" or "plan=lifetime", THE CheckoutPage SHALL display the
   corresponding plan
4. WHEN a user completes checkout, THE Router SHALL navigate to "/app"
5. WHEN a user clicks back, THE Router SHALL navigate to "/pricing"

### Requirement 6: 機能紹介ページのルート設定

**User Story:** As a user, I want to access feature pages via dedicated URLs, so that I can learn about specific
features.

#### Acceptance Criteria

1. WHEN a user visits "/features/projector", THE Router SHALL render the ProjectorPage component
2. WHEN a user visits "/features/hobbit", THE Router SHALL render the HobbitPage component
3. WHEN a user visits "/features/design", THE Router SHALL render the DesignPage component
4. WHEN a user visits "/features/novel", THE Router SHALL render the NovelFeaturePage component
5. WHEN a user clicks back on any feature page, THE Router SHALL navigate to "/"
6. WHEN a user clicks "Get Started" on any feature page, THE Router SHALL navigate to "/auth"

### Requirement 7: 法的ページのルート設定

**User Story:** As a user, I want to access terms and privacy pages via dedicated URLs, so that I can review legal
information.

#### Acceptance Criteria

1. WHEN a user visits "/terms", THE Router SHALL render the TermsOfServicePage component
2. WHEN a user visits "/privacy", THE Router SHALL render the PrivacyPolicyPage component
3. WHEN a user clicks back on terms page, THE Router SHALL navigate to the previous page
4. WHEN a user clicks back on privacy page, THE Router SHALL navigate to the previous page

### Requirement 8: メインアプリケーションのルート設定

**User Story:** As a user, I want to access the main application via a dedicated URL, so that I can use the core
features.

#### Acceptance Criteria

1. WHEN a user visits "/app", THE Router SHALL render the MainApp component
2. WHEN a user logs out from MainApp, THE Router SHALL navigate to "/"
3. THE MainApp route SHALL preserve all existing functionality without changes

### Requirement 9: 状態の引き継ぎ

**User Story:** As a developer, I want to pass state between routes, so that the user flow remains seamless.

#### Acceptance Criteria

1. WHEN navigating from pricing to checkout, THE Router SHALL pass the selected plan via URL query parameters or route
   state
2. WHEN navigating from auth to pricing, THE Router SHALL maintain the user's signup context
3. WHEN navigating to terms/privacy from any page, THE Router SHALL remember the previous page for back navigation

### Requirement 10: 404ページの処理

**User Story:** As a user, I want to see a helpful message when I visit an invalid URL, so that I can navigate back to a
valid page.

#### Acceptance Criteria

1. WHEN a user visits an undefined route, THE Router SHALL redirect to "/"
2. IF a user visits an invalid feature URL, THEN THE Router SHALL redirect to "/"
