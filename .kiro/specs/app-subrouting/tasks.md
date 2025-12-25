# Implementation Plan: App Subrouting Migration

## Overview

MainApp.tsxの状態ベースのビュー切り替えをReact RouterのネストされたルートとOutletパターンに移行する。

## Tasks

- [x] 1. AppLayoutコンポーネントの作成
  - [x] 1.1 src/pages/AppLayout.tsxを作成
    - Sidebar, Header, Outletの配置
    - データ状態（projects, hobbits, designs, novels）の管理
    - OutletContextでデータを子ルートに渡す
    - _Requirements: 1.1, 1.2, 9.1_

- [x] 2. AppRouterのネストルート設定
  - [x] 2.1 /projects配下のネストルートを定義
    - /projects, /projects/:projectId
    - /projects/:projectId/hobbits, /projects/:projectId/hobbits/:hobbitId
    - /projects/:projectId/novels, /projects/:projectId/novels/:novelId
    - /settings
    - /app → /projectsへリダイレクト（後方互換性）
    - _Requirements: 2.1, 2.2, 3.1, 3.2, 4.1, 4.2, 5.1, 5.2, 6.1, 6.2, 10.1_

- [x] 3. Sidebarの更新
  - [x] 3.1 useNavigateを使用したナビゲーションに変更
    - onNavigateコールバックを削除
    - navigate()でURL遷移
    - _Requirements: 7.1, 7.2_
  - [x] 3.2 URLからcurrentViewを判定
    - useLocationでパスを取得
    - パスに基づいてアクティブ状態を設定
    - _Requirements: 7.3_

- [x] 4. 各ビューコンポーネントの更新
  - [x] 4.1 ProjectDetailの更新
    - useParamsでprojectIdを取得
    - useOutletContextでデータを取得
    - _Requirements: 2.2, 2.3_
  - [x] 4.2 HobbitCanvasの更新
    - useParamsでprojectIdを取得
    - useOutletContextでデータを取得
    - _Requirements: 3.2, 3.3_
  - [x] 4.3 DesignListView/DesignViewの更新
    - useParamsでprojectId, hobbitIdを取得
    - _Requirements: 4.2, 4.3_
  - [x] 4.4 NovelView/NovelDetailの更新
    - useParamsでprojectId, novelIdを取得
    - _Requirements: 5.2, 5.3_
  - [x] 4.5 UserSettingsPageの更新
    - AppLayout内でレンダリング
    - _Requirements: 6.2_

- [x] 5. MainApp.tsxの削除/置き換え
  - [x] 5.1 MainApp.tsxをAppLayoutに置き換え
    - useState, if文を削除
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

- [x] 6. Checkpoint - 動作確認
  - 全ルートが正しくレンダリングされるか確認
  - サイドバーナビゲーションが正しく動作するか確認
  - ブラウザの戻る/進むが動作するか確認
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- 既存のUIデザインは一切変更しない
- データ状態の管理方法のみを変更
- 段階的に移行し、各ステップで動作確認を行う
