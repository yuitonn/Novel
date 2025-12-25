# Requirements Document

## Introduction

現在のpages/ディレクトリには大量のUI実装が直接記述されており、コードの可読性・再利用性が低い。Feature-Sliced
Designパターンに従い、pages/をルーティングエントリーポイントのみに簡素化し、実装をfeatures/に移行する。

## Glossary

- **Page**: ルーティングエントリーポイント（5-20行程度の薄いラッパー）
- **Feature**: 機能単位のディレクトリ（UI、ロジック、型を含む）
- **Feature_Component**: features/内のメインコンポーネント（例: AuthFeature.tsx）
- **Custom_Hook**: ロジックを分離したReactフック

## Requirements

### Requirement 1: Pagesの簡素化

**User Story:** As a developer, I want pages to be thin wrappers, so that I can easily understand the routing structure.

#### Acceptance Criteria

1. WHEN a page component is rendered, THE Page SHALL only import and render the corresponding Feature_Component
2. THE Page SHALL NOT contain UI implementation details (JSX beyond single component render)
3. THE Page SHALL NOT contain business logic or state management
4. THE Page SHALL be less than 20 lines of code

### Requirement 2: Landing Feature作成

**User Story:** As a developer, I want LandingPage content to be in features/landing, so that the code is organized by
feature.

#### Acceptance Criteria

1. WHEN LandingPage is rendered, THE Page SHALL render LandingFeature from features/landing
2. THE Landing_Feature SHALL contain all UI sections (Hero, Problems, Solution, Screenshots, etc.)
3. THE Landing_Feature SHALL use useAppNavigation hook for navigation
4. THE features/landing/index.ts SHALL export LandingFeature

### Requirement 3: Auth Feature作成

**User Story:** As a developer, I want AuthPage content to be in features/auth, so that authentication UI is
encapsulated.

#### Acceptance Criteria

1. WHEN AuthPage is rendered, THE Page SHALL render AuthFeature from features/auth
2. THE Auth_Feature SHALL contain login/signup forms
3. THE Auth_Feature SHALL use useAuth hook for authentication logic
4. THE features/auth/index.ts SHALL export AuthFeature

### Requirement 4: Pricing Feature作成

**User Story:** As a developer, I want PricingPage content to be in features/pricing, so that pricing UI is
encapsulated.

#### Acceptance Criteria

1. WHEN PricingPage is rendered, THE Page SHALL render PricingFeature from features/pricing
2. THE Pricing_Feature SHALL contain pricing plans and comparison
3. THE features/pricing/index.ts SHALL export PricingFeature

### Requirement 5: Checkout Feature作成

**User Story:** As a developer, I want CheckoutPage content to be in features/checkout, so that checkout flow is
encapsulated.

#### Acceptance Criteria

1. WHEN CheckoutPage is rendered, THE Page SHALL render CheckoutFeature from features/checkout
2. WHEN PayPayCheckoutPage is rendered, THE Page SHALL render PayPayCheckoutFeature from features/checkout
3. THE Checkout_Feature SHALL handle payment form and processing
4. THE features/checkout/index.ts SHALL export CheckoutFeature and PayPayCheckoutFeature

### Requirement 6: Legal Feature作成

**User Story:** As a developer, I want legal pages content to be in features/legal, so that legal content is
encapsulated.

#### Acceptance Criteria

1. WHEN TermsOfServicePage is rendered, THE Page SHALL render TermsOfService from features/legal
2. WHEN PrivacyPolicyPage is rendered, THE Page SHALL render PrivacyPolicy from features/legal
3. THE features/legal/index.ts SHALL export TermsOfService and PrivacyPolicy

### Requirement 7: Settings Feature作成

**User Story:** As a developer, I want SettingsPage content to be in features/settings, so that settings UI is
encapsulated.

#### Acceptance Criteria

1. WHEN SettingsPage is rendered, THE Page SHALL render SettingsFeature from features/settings
2. THE Settings_Feature SHALL contain profile, password, subscription management
3. THE features/settings/index.ts SHALL export SettingsFeature

### Requirement 8: Feature Pages Feature作成

**User Story:** As a developer, I want feature introduction pages to be in features/feature-pages, so that feature
showcase is encapsulated.

#### Acceptance Criteria

1. WHEN FeaturePages is rendered, THE Page SHALL render the appropriate feature page from features/feature-pages
2. THE features/feature-pages/index.ts SHALL export all feature page components

### Requirement 9: 既存Featuresの整理

**User Story:** As a developer, I want existing features (project, hobbit, design, novel) to follow the same pattern.

#### Acceptance Criteria

1. THE HobbitsPage SHALL remain as thin wrapper calling existing feature components
2. THE ProjectsPage SHALL remain as thin wrapper calling existing feature components
3. THE DesignsPage SHALL remain as thin wrapper calling existing feature components
4. THE NovelsPage SHALL remain as thin wrapper calling existing feature components

### Requirement 10: テストの移行

**User Story:** As a developer, I want tests to be co-located with features, so that tests are easy to find.

#### Acceptance Criteria

1. WHEN a feature has tests, THE tests SHALL be located in features/{feature}/**tests**/
2. THE pages/ directory SHALL NOT contain test files after migration
3. THE existing test coverage SHALL be maintained after migration

### Requirement 11: ビルド・テスト成功

**User Story:** As a developer, I want the application to build and pass tests after migration.

#### Acceptance Criteria

1. WHEN `npm run build` is executed, THE build SHALL succeed
2. WHEN `npm test` is executed, THE tests SHALL pass
3. WHEN `tsc --noEmit` is executed, THE type check SHALL succeed
