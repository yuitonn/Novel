# Implementation Plan: React Router v7 Migration

## Overview

現在のApp.tsxの状態ベースルーティングをReact Router
v7に移行する。既存の動作を維持しながら、段階的にルーティングを置き換える。

## Tasks

- [ ] 1. React Router v7のインストールと基本設定
  - `npm install react-router` を実行
  - main.tsxにBrowserRouterを追加
  - _Requirements: 1.1, 1.2_

- [ ] 2. ルーター基盤の作成
  - [ ] 2.1 src/router/AppRouter.tsx を作成
    - 全12ルートの定義
    - 404リダイレクト設定
    - _Requirements: 1.3, 10.1, 10.2_
  - [ ] 2.2 src/router/FeatureRouter.tsx を作成
    - 動的ルートパラメータの処理
    - 無効なfeature値のリダイレクト
    - _Requirements: 6.1, 6.2, 6.3, 6.4_
  - [ ] 2.3 src/router/index.tsx を作成（バレルエクスポート）
    - _Requirements: 1.1_

- [ ] 3. ナビゲーションフックの作成
  - [ ] 3.1 src/hooks/useAppNavigation.ts を作成
    - goToLanding, goToAuth, goToPricing等のメソッド
    - クエリパラメータ取得メソッド
    - _Requirements: 9.1, 9.2, 9.3_
  - [ ] 3.2 useAppNavigationのユニットテスト作成
    - 各メソッドが正しいURLを生成するかテスト
    - _Requirements: 9.1, 9.2, 9.3_

- [ ] 4. 型定義の追加
  - [ ] 4.1 src/types/router.ts を作成
    - LegalPageState, CheckoutState, AuthState型
    - _Requirements: 9.1, 9.2, 9.3_

- [ ] 5. LandingPageの移行
  - [ ] 5.1 LandingPageコンポーネントを修正
    - Props削除、useAppNavigationを使用
    - onGetStarted → goToAuth('signup')
    - onLogin → goToAuth('login')
    - onViewFeature → goToFeature
    - onViewTerms → goToTerms
    - onViewPrivacy → goToPrivacy
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [ ] 5.2 LandingPageのルーティングテスト作成
    - "/"でLandingPageがレンダリングされるかテスト
    - _Requirements: 2.1_

- [ ] 6. AuthPageの移行
  - [ ] 6.1 AuthPageコンポーネントを修正
    - Props削除、useAppNavigationを使用
    - クエリパラメータからmodeを取得
    - onLogin → goToApp
    - onSignup → goToPricing
    - onBack → goToLanding
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
  - [ ] 6.2 AuthPageのルーティングテスト作成
    - "/auth?mode=login"と"/auth?mode=signup"のテスト
    - _Requirements: 3.2, 3.3_

- [ ] 7. PricingPageの移行
  - [ ] 7.1 PricingPageコンポーネントを修正
    - Props削除、useAppNavigationを使用
    - onSelectPlan → goToCheckout
    - onBack → goToLanding
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 8. CheckoutPageの移行
  - [ ] 8.1 CheckoutPageコンポーネントを修正
    - Props削除、useAppNavigationを使用
    - クエリパラメータからplanを取得
    - onComplete → goToApp
    - onBack → goToPricing
    - _Requirements: 5.1, 5.3, 5.4, 5.5_
  - [ ] 8.2 PayPayCheckoutPageコンポーネントを修正
    - 同様の修正
    - _Requirements: 5.2, 5.3, 5.4, 5.5_
  - [ ] 8.3 CheckoutPageのルーティングテスト作成
    - クエリパラメータのテスト
    - **Property 5: Query Parameter Preservation**
    - **Validates: Requirements 5.3, 9.1**

- [ ] 9. FeaturePagesの移行
  - [ ] 9.1 FeaturePagesコンポーネントを修正
    - Props削除、useAppNavigationを使用
    - onBack → goToLanding
    - onGetStarted → goToAuth('signup')
    - _Requirements: 6.5, 6.6_
  - [ ] 9.2 FeaturePagesのプロパティテスト作成
    - **Property 2: Feature Page Navigation Consistency**
    - **Validates: Requirements 6.5, 6.6**

- [ ] 10. 法的ページの移行
  - [ ] 10.1 TermsOfServicePageコンポーネントを修正
    - Props削除、useAppNavigationを使用
    - onBack → goBack（route stateから戻り先取得）
    - _Requirements: 7.1, 7.3_
  - [ ] 10.2 PrivacyPolicyPageコンポーネントを修正
    - 同様の修正
    - _Requirements: 7.2, 7.4_
  - [ ] 10.3 法的ページのプロパティテスト作成
    - **Property 3: Legal Page Back Navigation**
    - **Validates: Requirements 7.3, 7.4, 9.3**

- [ ] 11. MainAppの移行
  - [ ] 11.1 MainAppコンポーネントを修正
    - Props削除、useAppNavigationを使用
    - onLogout → goToLanding
    - _Requirements: 8.1, 8.2, 8.3_

- [ ] 12. App.tsxの置き換え
  - [ ] 12.1 App.tsxをAppRouterに置き換え
    - useState, if文を削除
    - AppRouterコンポーネントをレンダリング
    - _Requirements: 1.1, 1.3_

- [ ] 13. Checkpoint - 基本動作確認
  - 全ルートが正しくレンダリングされるか確認
  - ナビゲーションが正しく動作するか確認
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 14. プロパティテストの実装
  - [ ] 14.1 Route Coverageテスト作成
    - **Property 1: Route Coverage**
    - **Validates: Requirements 1.3**
  - [ ] 14.2 Invalid Route Handlingテスト作成
    - **Property 4: Invalid Route Handling**
    - **Validates: Requirements 10.1, 10.2**

- [ ] 15. Final Checkpoint - 全テスト実行
  - Ensure all tests pass, ask the user if questions arise.
  - ブラウザでの手動確認

## Notes

- 各ページコンポーネントの修正は、既存のUIを一切変更しない
- ナビゲーションロジックのみを置き換える
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
