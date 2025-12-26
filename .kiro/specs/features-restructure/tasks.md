# Implementation Plan: Features Restructure

## Overview

features/ディレクトリを段階的に再構成する。各段階でビルドとテストを確認しながら進める。

## Tasks

- [x] 1. marketing/モジュールの作成
  - [x] 1.1 marketing/ディレクトリ構造を作成
    - marketing/landing/、marketing/pricing/、marketing/checkout/、marketing/legal/を作成
    - _Requirements: 1.1_
  - [x] 1.2 landing機能を移動
    - src/features/landing/ → src/features/marketing/landing/
    - components/をそのまま維持
    - _Requirements: 1.1, 1.2_
  - [x] 1.3 pricing機能を移動
    - src/features/pricing/ → src/features/marketing/pricing/
    - _Requirements: 1.1, 1.2_
  - [x] 1.4 checkout機能を移動
    - src/features/checkout/ → src/features/marketing/checkout/
    - _Requirements: 1.1, 1.2_
  - [x] 1.5 legal機能を移動
    - src/features/legal/ → src/features/marketing/legal/
    - _Requirements: 1.1, 1.2_
  - [x] 1.6 marketing/index.tsを作成
    - 全サブfeatureをre-export
    - _Requirements: 1.3_
  - [x] 1.7 インポートパスを更新
    - 全ての参照元を新パスに更新
    - _Requirements: 6.1_

- [x] 2. Checkpoint - marketing移動の検証
  - npm run buildとnpm testを実行して確認
  - _Requirements: 6.2, 6.3_

- [x] 3. app/モジュールの作成
  - [x] 3.1 app/ディレクトリ構造を作成
    - app/project/、app/hobbit/、app/design/、app/action/、app/novel/、app/settings/を作成
    - _Requirements: 2.1_
  - [x] 3.2 project機能を移動
    - src/features/project/ → src/features/app/project/
    - _Requirements: 2.1, 2.2_
  - [x] 3.3 hobbit機能を移動
    - src/features/hobbit/ → src/features/app/hobbit/
    - _Requirements: 2.1, 2.2_
  - [x] 3.4 design機能を移動
    - src/features/design/ → src/features/app/design/
    - _Requirements: 2.1, 2.2_
  - [x] 3.5 action機能を移動
    - src/features/action/ → src/features/app/action/
    - _Requirements: 2.1, 2.2_
  - [x] 3.6 novel機能を移動
    - src/features/novel/ → src/features/app/novel/
    - _Requirements: 2.1, 2.2_
  - [x] 3.7 settings機能を移動
    - src/features/settings/ → src/features/app/settings/
    - _Requirements: 2.1, 2.2_
  - [x] 3.8 app/index.tsを作成
    - 全サブfeatureをre-export
    - _Requirements: 2.3_
  - [x] 3.9 インポートパスを更新
    - 全ての参照元を新パスに更新
    - _Requirements: 6.1_

- [x] 4. Checkpoint - app移動の検証
  - npm run buildとnpm testを実行して確認
  - _Requirements: 6.2, 6.3_

- [x] 5. ActionViewのリファクタリング
  - [x] 5.1 constants.tsを作成
    - 象限ごとの設定（getQuadrantConfig）を抽出
    - _Requirements: 4.3_
  - [x] 5.2 useAction.tsフックを作成
    - 状態管理とハンドラーロジックを抽出
    - _Requirements: 4.2_
  - [x] 5.3 components/を作成
    - ActionHeader、ActionProgress、DesignCard、CompletionSectionを抽出
    - _Requirements: 4.1_
  - [x] 5.4 ActionFeature.tsxを作成
    - 分割したコンポーネントを組み合わせ
    - _Requirements: 4.1, 4.2, 4.3_
  - [x] 5.5 index.tsを更新
    - ActionFeatureをexport
    - _Requirements: 3.3_

- [x] 6. Checkpoint - Action リファクタリングの検証
  - npm run buildとnpm testを実行して確認
  - _Requirements: 6.2, 6.3_

- [x] 7. Novelのコンポーネント整理
  - [x] 7.1 components/ディレクトリを作成
    - NovelDetail.tsx、NovelLabelModal.tsxを移動
    - _Requirements: 5.2_
  - [x] 7.2 NovelFeature.tsxにリネーム
    - NovelView.tsx → NovelFeature.tsx
    - _Requirements: 5.1_
  - [x] 7.3 index.tsを更新
    - 外部公開が必要なコンポーネントのみexport
    - _Requirements: 5.3_
  - [x] 7.4 インポートパスを更新
    - 内部参照を相対パスに更新
    - _Requirements: 6.1_

- [x] 8. Checkpoint - Novel整理の検証
  - npm run buildとnpm testを実行して確認
  - _Requirements: 6.2, 6.3_

- [x] 9. 最終検証
  - [x] 9.1 全体ビルド確認
    - npm run build
    - _Requirements: 6.2_
  - [x] 9.2 全テスト実行
    - npm test
    - _Requirements: 6.3_
  - [x] 9.3 アプリケーション動作確認
    - 主要機能の手動確認
    - _Requirements: 6.1, 6.2, 6.3_

## Notes

- 各Checkpointでビルドとテストを確認してから次に進む
- インポートパスの更新は各移動タスクの直後に行う
- auth/は変更しない（Requirements 7）
