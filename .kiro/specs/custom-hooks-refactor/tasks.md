# Implementation Plan: Custom Hooks Refactor

## Overview

AppLayout.tsxのデータ状態管理をZustandストアとカスタムフックに分離する。

## Tasks

- [x] 1. Zustandのインストールと基本設定
  - [x] 1.1 zustandをインストール
    - `npm install zustand`
    - _Requirements: 5.1_
  - [x] 1.2 src/stores/appStore.tsを作成
    - 初期状態とアクションを定義
    - _Requirements: 5.1, 5.2_

- [x] 2. カスタムフックの作成
  - [x] 2.1 src/features/project/hooks/useProjects.tsを作成
    - projects状態とCRUD操作
    - _Requirements: 1.1, 1.2, 1.3_
  - [x] 2.2 src/features/hobbit/hooks/useHobbits.tsを作成
    - hobbits状態とCRUD操作、projectIdフィルタ
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [x] 2.3 src/features/design/hooks/useDesigns.tsを作成
    - designs状態とCRUD操作、hobbitIdフィルタ
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [x] 2.4 src/features/novel/hooks/useNovels.tsを作成
    - novels状態とCRUD操作
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [x] 3. バレルエクスポートの更新
  - [x] 3.1 各featureのindex.tsにフックをエクスポート追加
    - _Requirements: 1.3, 2.4, 3.4, 4.4_

- [x] 4. ページコンポーネントの更新
  - [x] 4.1 ProjectListPage.tsxをuseProjectsに移行
    - useAppDataをuseProjectsに置き換え
    - _Requirements: 6.1_
  - [x] 4.2 ProjectsPage.tsxをuseProjects, useHobbits, useNovelsに移行
    - _Requirements: 6.1_
  - [x] 4.3 HobbitsPage.tsxをuseHobbits, useDesigns, useNovelsに移行
    - _Requirements: 6.1_
  - [x] 4.4 DesignsPage.tsxをuseHobbits, useDesignsに移行
    - _Requirements: 6.1_
  - [x] 4.5 NovelsPage.tsxをuseHobbits, useDesigns, useNovelsに移行
    - _Requirements: 6.1_

- [x] 5. AppLayoutの簡素化
  - [x] 5.1 AppLayout.tsxからデータ状態を削除
    - useState, OutletContextを削除
    - レイアウトのみに専念
    - _Requirements: 6.1, 6.2, 6.3_

- [x] 6. 不要コードの削除
  - [x] 6.1 useAppData.tsを削除
    - _Requirements: 6.3_
  - [x] 6.2 AppDataContext型を削除
    - _Requirements: 6.3_

- [x] 7. Checkpoint - 動作確認
  - `npm run build` が成功することを確認
  - `npm test` が全てパスすることを確認
  - `tsc --noEmit` が成功することを確認
  - _Requirements: 7.1, 7.2, 7.3_

## Notes

- 既存のUIデザインは一切変更しない
- 段階的に移行し、各ステップで動作確認を行う
- Zustandはシンプルで軽量、ボイラープレートが少ない
