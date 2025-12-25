# Implementation Plan: Page to Feature Migration

## Overview

pages/をルーティングエントリーポイントのみに簡素化し、UI実装をfeatures/に移行する。

## Tasks

- [x] 1. Auth Feature作成
  - [x] 1.1 features/auth/ディレクトリ構造を作成
    - AuthFeature.tsx, hooks/useAuth.ts, index.ts
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [x] 1.2 AuthPage.tsxを薄いラッパーに変更
    - AuthFeatureをインポートして返すのみ
    - _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [x] 1.3 AuthPage.test.tsxをfeatures/auth/**tests**/に移行
    - _Requirements: 10.1, 10.2_

- [x] 2. Legal Feature作成
  - [x] 2.1 features/legal/ディレクトリ構造を作成
    - TermsOfService.tsx, PrivacyPolicy.tsx, index.ts
    - _Requirements: 6.1, 6.2, 6.3_
  - [x] 2.2 TermsOfServicePage.tsx, PrivacyPolicyPage.tsxを薄いラッパーに変更
    - _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [x] 2.3 LegalPages.test.tsxをfeatures/legal/**tests**/に移行
    - _Requirements: 10.1, 10.2_

- [x] 3. Checkpoint - ビルドとテスト確認
  - `npm run build` が成功することを確認
  - `npm test` が全てパスすることを確認
  - _Requirements: 11.1, 11.2, 11.3_

- [x] 4. Pricing Feature作成
  - [x] 4.1 features/pricing/ディレクトリ構造を作成
    - PricingFeature.tsx, index.ts
    - _Requirements: 4.1, 4.2_
  - [x] 4.2 PricingPage.tsxを薄いラッパーに変更
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [x] 5. Checkout Feature作成
  - [x] 5.1 features/checkout/ディレクトリ構造を作成
    - CheckoutFeature.tsx, PayPayCheckoutFeature.tsx, index.ts
    - _Requirements: 5.1, 5.2, 5.3, 5.4_
  - [x] 5.2 CheckoutPage.tsx, PayPayCheckoutPage.tsxを薄いラッパーに変更
    - _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [x] 5.3 CheckoutPage.test.tsxをfeatures/checkout/**tests**/に移行
    - _Requirements: 10.1, 10.2_

- [x] 6. Checkpoint - ビルドとテスト確認
  - `npm run build` が成功することを確認
  - `npm test` が全てパスすることを確認
  - _Requirements: 11.1, 11.2, 11.3_

- [x] 7. Settings Feature作成
  - [x] 7.1 features/settings/ディレクトリ構造を作成
    - SettingsFeature.tsx, hooks/useSettings.ts, index.ts
    - _Requirements: 7.1, 7.2, 7.3_
  - [x] 7.2 SettingsPage.tsxを薄いラッパーに変更
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [x] 8. Feature Pages Feature作成
  - [x] 8.1 features/feature-pages/ディレクトリ構造を作成
    - ProjectorFeature.tsx, HobbitFeature.tsx, DesignFeature.tsx, NovelFeature.tsx, hooks/useFeaturePage.ts, index.ts
    - _Requirements: 8.1, 8.2_
  - [x] 8.2 FeaturePages.tsxを薄いラッパーに変更
    - _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [x] 8.3 FeaturePages.test.tsxをfeatures/feature-pages/**tests**/に移行
    - _Requirements: 10.1, 10.2_

- [x] 9. Checkpoint - ビルドとテスト確認
  - `npm run build` が成功することを確認
  - `npm test` が全てパスすることを確認
  - _Requirements: 11.1, 11.2, 11.3_

- [x] 10. Landing Feature作成
  - [x] 10.1 features/landing/ディレクトリ構造を作成
    - LandingFeature.tsx, hooks/useLanding.ts, constants.ts, index.ts
    - components/HeroSection.tsx, ProblemsSection.tsx, CoreProblemSection.tsx, SolutionSection.tsx,
      ScreenshotsSection.tsx, FeaturesSection.tsx, PricingSection.tsx, CTASection.tsx, FooterSection.tsx
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [x] 10.2 LandingPage.tsxを薄いラッパーに変更
    - _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [x] 10.3 LandingPage.test.tsxをfeatures/landing/**tests**/に移行
    - _Requirements: 10.1, 10.2_

- [x] 11. 既存Pagesの確認と整理
  - [x] 11.1 HobbitsPage, ProjectsPage, DesignsPage, NovelsPageが薄いラッパーであることを確認
    - これらは既存のfeatures/を使用しており、ルーティングとデータ取得のコーディネーターとして機能
    - _Requirements: 9.1, 9.2, 9.3, 9.4_
  - [x] 11.2 AppLayout.tsxの確認
    - レイアウトコンポーネントとして適切
    - _Requirements: 1.1_

- [x] 12. Final Checkpoint - 全体確認
  - [x] `npm run build` が成功することを確認
  - [x] `npm test` が全てパスすることを確認 (42 tests)
  - [x] `tsc --noEmit` が成功することを確認
  - [x] pages/にテストファイルがないことを確認
  - _Requirements: 10.2, 11.1, 11.2, 11.3_

## Notes

- 既存のUIデザインは一切変更しない
- 段階的に移行し、各チェックポイントで動作確認を行う
- テストは移行後も同じカバレッジを維持する
- 大きなファイル（LandingPage）は最後に対応

## Completed Summary

移行完了したfeatures:

- `features/auth/` - 認証機能
- `features/legal/` - 利用規約・プライバシーポリシー
- `features/pricing/` - 料金プラン
- `features/checkout/` - 決済機能
- `features/settings/` - 設定機能
- `features/feature-pages/` - 機能紹介ページ
- `features/landing/` - ランディングページ

既存のfeatures（変更なし）:

- `features/project/` - プロジェクト管理
- `features/hobbit/` - Hobbit管理
- `features/design/` - Design管理
- `features/novel/` - Novel管理
- `features/action/` - Action管理
