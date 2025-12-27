# Implementation Plan: react-matrix-canvas

## Overview

`react-matrix-canvas`
ライブラリをゼロから構築し、npm公開可能な状態にする。現在のNovelプロジェクトのHobbit実装をベースに、汎用的なマトリクスキャンバスコンポーネントを作成する。

## Tasks

- [x] 1. プロジェクトセットアップ
  - [x] 1.1 新規ディレクトリ `packages/react-matrix-canvas` を作成
    - package.json（name, version, peerDependencies）
    - tsconfig.json（ライブラリ用設定）
    - vite.config.ts（ライブラリビルド設定）
    - _Requirements: 8.1, 8.2, 8.3_

  - [x] 1.2 型定義ファイルを作成
    - `src/types.ts` に Position, ZoneConfig, MarkerProps 等を定義
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [x] 2. コアhooksの実装
  - [x] 2.1 `useZoneDetection` hookを実装
    - 座標からゾーンIDを判定するロジック
    - ゾーンなし/2ゾーン/4ゾーン/9ゾーン対応
    - _Requirements: 3.3, 5.1_

  - [x] 2.2 Property test: Zone detection accuracy
    - **Property 5: Zone detection accuracy**
    - **Validates: Requirements 3.3, 5.1**

  - [x] 2.3 `useDraggable` hookを実装
    - 現在のHobbit実装をベースに汎用化
    - 座標クランプ（0-100）
    - _Requirements: 3.1, 3.2, 3.4, 3.5_

  - [x] 2.4 Property test: Drag position clamping
    - **Property 4: Drag position clamping**
    - **Validates: Requirements 3.4**

  - [x] 2.5 `useTooltip` hookを実装
    - 現在のHobbit実装をベースに汎用化
    - 表示/非表示遅延対応
    - _Requirements: 4.1, 4.2, 4.5_

- [x] 3. Checkpoint - hooks完成確認
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. コンポーネントの実装
  - [x] 4.1 `MatrixContext` を実装
    - キャンバス状態の共有
    - getZoneFromPosition, getDefaultPosition の提供
    - _Requirements: 2.3_

  - [x] 4.2 `Zone` コンポーネントを実装
    - ラベル・背景色の表示
    - グリッドレイアウト対応
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 4.3 Property test: Zone rendering consistency
    - **Property 1: Zone rendering consistency**
    - **Validates: Requirements 1.1, 1.2, 1.3**

  - [x] 4.4 `Marker` コンポーネントを実装
    - ドラッグ機能（useDraggable使用）
    - ツールチップ機能（useTooltip使用）
    - カスタムレンダリング対応
    - _Requirements: 2.1, 2.2, 2.4, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3_

  - [x] 4.5 Property test: Marker position accuracy
    - **Property 2: Marker position accuracy**
    - **Validates: Requirements 2.1, 2.4**

  - [x] 4.6 Property test: Default position within zone bounds
    - **Property 3: Default position within zone bounds**
    - **Validates: Requirements 2.3**

  - [x] 4.7 `Tooltip` コンポーネントを実装
    - Portal使用でbody直下にレンダリング
    - カスタムコンテンツ対応
    - _Requirements: 4.3, 4.4_

  - [x] 4.8 `MatrixCanvas` コンポーネントを実装
    - Zone, Marker, Tooltipの統合
    - onCanvasClickイベント
    - ゾーンなし対応
    - _Requirements: 1.1, 1.3, 5.1, 5.2, 5.3_

- [x] 5. Checkpoint - コンポーネント完成確認
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. アクセシビリティ対応
  - [x] 6.1 キーボードナビゲーションを実装
    - Markerのフォーカス対応
    - 矢印キーでの移動
    - _Requirements: 6.1, 6.2_

  - [x] 6.2 Property test: Keyboard movement direction
    - **Property 6: Keyboard movement direction**
    - **Validates: Requirements 6.2**

  - [x] 6.3 ARIA属性を追加
    - role, aria-label等
    - _Requirements: 6.3_

- [x] 7. エクスポートとビルド設定
  - [x] 7.1 `src/index.ts` でエクスポートを整理
    - コンポーネント、hooks、型をエクスポート
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [x] 7.2 ビルド確認
    - ESM/CJS両方のビルド確認
    - 型定義ファイル生成確認
    - _Requirements: 8.2, 8.3_

- [x] 8. ドキュメントとサンプル
  - [x] 8.1 README.mdを作成
    - インストール方法
    - 基本的な使用例
    - API リファレンス

  - [x] 8.2 サンプルコード作成
    - 2x2マトリクス（アイゼンハワー）
    - ゾーンなしフリーキャンバス

- [x] 9. Final checkpoint
  - All 33 tests passing ✓
  - ESM/CJS build verified ✓

## Notes

- All tasks including property tests are required
- 現在のNovelプロジェクトの `src/features/app/hobbit/hooks/` をベースに実装
- `packages/` ディレクトリにモノレポ構成で配置
- npm公開は別途手動で実施
