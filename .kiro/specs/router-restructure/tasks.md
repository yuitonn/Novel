# Implementation Plan: Router Restructure

## Overview

React Router v7のベストプラクティスに基づき、ルーター構成をリファクタリングする。createBrowserRouter +
RouterProviderへの移行、ルート分割、レイアウト分離、pages/削除を実施。

## Tasks

- [x] 1. レイアウトフォルダの作成と移動
  - [x] 1.1 src/layouts/フォルダを作成
    - MarketingLayout.tsx, AuthLayout.tsx, index.tsを作成
    - _Requirements: 3.1, 3.3, 3.4_
  - [x] 1.2 AppLayoutをpages/app/からlayouts/に移動
    - インポートパスの更新
    - _Requirements: 3.1, 3.2_

- [x] 2. ルーター構成の作成
  - [x] 2.1 src/router/routes/フォルダ構成を作成
    - types.ts（AppRouteObject型定義）
    - _Requirements: 1.1, 2.3_
  - [x] 2.2 marketing.tsxを作成
    - MarketingLayout + 各Featureのルート定義
    - _Requirements: 1.1, 1.3_
  - [x] 2.3 auth.tsxを作成
    - AuthLayout + AuthFeatureのルート定義
    - _Requirements: 1.1, 1.3_
  - [x] 2.4 app.tsxを作成
    - AppLayout + 各Featureのルート定義（AuthGuardラップ）
    - _Requirements: 1.1, 1.3_
  - [x] 2.5 routes/index.tsを作成
    - 全ルートの結合とエクスポート
    - _Requirements: 1.1_

- [x] 3. AuthGuardの実装
  - [x] 3.1 src/router/guards/AuthGuard.tsxを作成
    - 認証状態チェックとリダイレクト処理
    - 元URLの保存
    - _Requirements: 5.1, 5.2, 5.3_
  - [x] 3.2 AuthGuardのユニットテストを作成
    - 認証/未認証時の動作検証
    - **Property 2: AuthGuard Redirect Behavior**
    - **Property 3: AuthGuard Render Behavior**
    - **Validates: Requirements 5.1, 5.2, 5.3**

- [x] 4. ルーターエントリーポイントの更新
  - [x] 4.1 src/router/index.tsを更新
    - createBrowserRouter + RouterProvider構成に変更
    - _Requirements: 2.1, 2.2_
  - [x] 4.2 src/App.tsxの確認
    - AppRouterのインポートが正しいことを確認
    - _Requirements: 2.2_

- [x] 5. Checkpoint - ビルド確認
  - npm run buildでエラーがないことを確認
  - 動作確認（各ルートへのナビゲーション）

- [x] 6. pages/フォルダの削除
  - [x] 6.1 pages/フォルダを削除
    - 全ファイルを削除
    - _Requirements: 4.1, 4.2_
  - [x] 6.2 インポートパスの確認と修正
    - pages/からのインポートがないことを確認
    - _Requirements: 4.1_

- [x] 7. 最終確認
  - [x] 7.1 全URLパターンの動作確認
    - 各ルートへのナビゲーションが正常に動作することを確認
    - _Requirements: 6.1, 6.2, 6.3_
  - [x] 7.2 ルーティングのインテグレーションテスト
    - 全URLパターンのテスト
    - **Property 4: URL Pattern Preservation**
    - **Validates: Requirements 6.1, 6.2**

## Notes

- タスク5のCheckpointでビルドエラーがあれば、先に進む前に修正
- AuthGuardは現在の認証ストア（authStore）を使用
- MarketingLayoutは最小限の実装（将来的にヘッダー/フッター追加可能）
- 全タスクは必須
