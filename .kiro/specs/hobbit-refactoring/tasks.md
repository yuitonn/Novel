# Implementation Plan: Hobbit Refactoring

## Overview

HobbitDotコンポーネントをカスタムフックとサブコンポーネントに分割し、可読性・保守性を向上させる。

## Tasks

- [x] 1. Domain層の拡張
  - [x] 1.1 getHobbitDotColor関数を追加
    - area と status から色を返す純粋関数
    - 既存のインラインスタイルロジックを移動
    - _Requirements: 4.2_
  - [x] 1.2 calculateAreaFromPosition関数を追加
    - x, y座標からエリアを判定
    - 既存のgetHobbitAreaFromPositionと統合
    - _Requirements: 4.1_
  - [x] 1.3 Property test: Position to Area Mapping
    - **Property 1: Position to Area Mapping**
    - **Validates: Requirements 1.2**

- [x] 2. useDraggable フック作成
  - [x] 2.1 useDraggable.ts を作成
    - isDragging状態管理
    - mousedown/mousemove/mouseupイベント処理
    - 位置・エリア計算ロジック
    - _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [x] 2.2 Unit test: useDraggable基本動作
    - _Requirements: 1.1, 1.4_

- [x] 3. useTooltip フック作成
  - [x] 3.1 useTooltip.ts を作成
    - showTooltip状態管理
    - 位置計算ロジック
    - 遅延非表示（200ms）
    - クリーンアップ処理
    - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - [x] 3.2 Unit test: useTooltip基本動作
    - _Requirements: 2.1, 2.4_

- [x] 4. useModalManager フック作成
  - [x] 4.1 useModalManager.ts を作成
    - 4種類のモーダル状態管理
    - open/close/closeAll関数
    - isAnyModalOpen派生状態
    - NovelModal開く時にLeaveActionModalを閉じるロジック
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  - [x] 4.2 Property test: Modal Exclusivity
    - **Property 2: Modal Exclusivity**
    - **Validates: Requirements 3.2**
  - [x] 4.3 Property test: isAnyModalOpen Consistency
    - **Property 3: isAnyModalOpen Consistency**
    - **Validates: Requirements 3.3**

- [x] 5. Checkpoint - フック動作確認
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. HobbitTooltip コンポーネント作成
  - [x] 6.1 HobbitTooltip.tsx を作成
    - ツールチップUIを分離
    - エリア別ボタン表示ロジック
    - createPortalでbodyにレンダリング
    - _Requirements: 6.1, 6.2, 6.3_
  - [x] 6.2 Unit test: HobbitTooltip各エリアのレンダリング
    - _Requirements: 6.3_

- [x] 7. HobbitDot リファクタリング
  - [x] 7.1 HobbitDot.tsx を書き換え
    - useDraggable, useTooltip, useModalManagerを使用
    - HobbitTooltipコンポーネントを使用
    - 150行以下に簡素化
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [x] 8. 命名規則の統一
  - [x] 8.1 QuadrantGrid.tsx → AreaGrid.tsx にリネーム
    - ファイル名変更
    - コンポーネント名変更
    - _Requirements: 7.1_
  - [x] 8.2 関連するimportとexportを更新
    - components/index.ts
    - 使用箇所のimport
    - _Requirements: 7.2, 7.3_
  - [x] 8.3 domain/hobbitArea.ts の deprecated エイリアス整理
    - QUADRANTS → HOBBIT_AREAS への移行確認
    - _Requirements: 7.2_

- [x] 9. Final Checkpoint
  - Ensure all tests pass, ask the user if questions arise.
  - HobbitDotが150行以下であることを確認

## Notes

- 既存の動作を壊さないよう、段階的にリファクタリング
- 各フックは独立してテスト可能な設計
