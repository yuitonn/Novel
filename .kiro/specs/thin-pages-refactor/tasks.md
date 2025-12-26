# Implementation Plan: Thin Pages Refactor

## Overview

pages/を薄いラッパーに変更し、ロジックをfeatures/に移動する。

## Tasks

- [x] 1. HobbitFeatureのリファクタリング
  - [x] 1.1 HobbitFeature.tsxにHobbitsPageのロジックを移動
    - useParams, useNavigate, hooks呼び出しを移動
    - quadrant判定ロジックを移動
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  - [x] 1.2 HobbitsPage.tsxを薄いラッパーに変更
    - `<HobbitFeature />`のみ返す
    - _Requirements: 1.1_
  - [x] 1.3 hobbit/index.tsを更新
    - HobbitFeatureのみエクスポート
    - _Requirements: 7.1, 7.2_

- [x] 2. Checkpoint - Hobbitリファクタリングの検証
  - npm run buildとnpm testを実行
  - _Requirements: 8.1, 8.2_

- [x] 3. ProjectFeatureのリファクタリング
  - [x] 3.1 ProjectFeature.tsxを作成（詳細用）
    - ProjectsPageのロジックを移動
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [x] 3.2 ProjectListFeature.tsxを作成
    - ProjectListPageのロジックを移動
    - _Requirements: 3.1, 3.2, 3.3_
  - [x] 3.3 ProjectsPage.tsx, ProjectListPage.tsxを薄いラッパーに変更
    - _Requirements: 2.1, 3.1_
  - [x] 3.4 project/index.tsを更新
    - ProjectFeature, ProjectListFeatureのみエクスポート
    - _Requirements: 7.1, 7.2_

- [x] 4. Checkpoint - Projectリファクタリングの検証
  - npm run buildとnpm testを実行
  - _Requirements: 8.1, 8.2_

- [x] 5. DesignFeatureのリファクタリング
  - [x] 5.1 DesignFeature.tsxにDesignsPageのロジックを移動
    - _Requirements: 4.1, 4.2, 4.3, 4.4_
  - [x] 5.2 DesignsPage.tsxを薄いラッパーに変更
    - _Requirements: 4.1_
  - [x] 5.3 design/index.tsを更新
    - _Requirements: 7.1, 7.2_

- [x] 6. Checkpoint - Designリファクタリングの検証
  - npm run buildとnpm testを実行
  - _Requirements: 8.1, 8.2_

- [x] 7. NovelFeatureのリファクタリング
  - [x] 7.1 NovelFeature.tsxにNovelsPageのロジックを移動
    - 一覧/詳細の切り替えロジックを含む
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_
  - [x] 7.2 NovelsPage.tsxを薄いラッパーに変更
    - _Requirements: 5.1_
  - [x] 7.3 novel/index.tsを更新
    - _Requirements: 7.1, 7.2_

- [x] 8. Checkpoint - Novelリファクタリングの検証
  - npm run buildとnpm testを実行
  - _Requirements: 8.1, 8.2_

- [x] 9. AppLayoutの整理
  - [x] 9.1 ProjectForm表示ロジックをproject featureに移動
    - AppLayoutからProjectForm関連のstate/hooksを削除
    - _Requirements: 6.1, 6.2, 6.3_
  - [x] 9.2 AppLayoutを最小化
    - レイアウト関連のみ残す
    - _Requirements: 6.1_

- [x] 10. 最終検証
  - [x] 10.1 全体ビルド確認
    - npm run build
    - _Requirements: 8.1_
  - [x] 10.2 全テスト実行
    - npm test
    - _Requirements: 8.2_
  - [x] 10.3 UI動作確認
    - 主要機能の手動確認
    - _Requirements: 8.3_

## Notes

- 各Checkpointでビルドとテストを確認してから次に進む
- UI/UXは変更しない
- 既存の後方互換エイリアスは削除可能（pages/が直接使わなくなるため）
