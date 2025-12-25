# Implementation Plan: Directory Restructure

## Overview

srcディレクトリ構造を再編成し、モダンなReactプロジェクト構成に移行する。パスエイリアス設定、featuresの昇格、pagesの移動、共通コンポーネントのフラット化を行う。

## Tasks

- [x] 1. パスエイリアスの設定
  - [x] 1.1 tsconfig.jsonにpaths設定を追加
    - `@/*` を `src/*` にマッピング
    - _Requirements: 3.1, 3.2_
  - [x] 1.2 vite.config.tsにresolve.alias設定を追加
    - `@` を `src` にマッピング
    - _Requirements: 3.3_
  - [x] 1.3 ビルド確認
    - `npm run build` が成功することを確認
    - _Requirements: 7.3_

- [x] 2. featuresディレクトリの昇格
  - [x] 2.1 src/features/ ディレクトリを作成
    - _Requirements: 1.1_
  - [x] 2.2 src/components/features/\* を src/features/ に移動
    - action, design, hobbit, novel, project
    - _Requirements: 1.2, 1.3_
  - [x] 2.3 各featureにindex.ts（バレルエクスポート）を作成
    - _Requirements: 2.1, 2.2_

- [x] 3. pagesディレクトリの移動
  - [x] 3.1 src/pages/ ディレクトリを作成
    - _Requirements: 5.1_
  - [x] 3.2 src/components/pages/\* を src/pages/ に移動
    - _Requirements: 5.1_

- [x] 4. 共通コンポーネントのフラット化
  - [x] 4.1 src/components/layout/\* を src/components/ に移動
    - Header.tsx, Sidebar.tsx
    - _Requirements: 4.1_
  - [x] 4.2 src/components/common/\* を src/components/ に移動
    - ConfirmModal.tsx, DeleteConfirmModal.tsx
    - _Requirements: 4.1_
  - [x] 4.3 空になったディレクトリを削除
    - src/components/layout/, src/components/common/
    - _Requirements: 6.2_

- [x] 5. 不要ディレクトリの削除
  - [x] 5.1 src/components/figma/ を削除
    - ImageWithFallbackは未使用
    - _Requirements: 6.1_
  - [x] 5.2 .eslintrc.jsのImageWithFallbackルールを削除
    - _Requirements: 6.3_

- [x] 6. インポートパスの更新
  - [x] 6.1 src/features/ 内のインポートを更新
    - 相対パスを `@/` エイリアスに変更
    - _Requirements: 7.1, 7.2_
  - [x] 6.2 src/pages/ 内のインポートを更新
    - featuresからのインポートをバレルエクスポート経由に変更
    - _Requirements: 5.2, 7.1, 7.2_
  - [x] 6.3 src/components/ 内のインポートを更新
    - _Requirements: 7.1, 7.2_
  - [x] 6.4 src/router/ 内のインポートを更新
    - _Requirements: 7.1, 7.2_

- [x] 7. Checkpoint - ビルドとテスト確認
  - `npm run build` が成功することを確認
  - `npm test` が全てパスすることを確認
  - `tsc --noEmit` が成功することを確認
  - **Property 1: Build Success After Restructure**
  - **Property 2: Test Suite Integrity**
  - **Property 3: Import Path Resolution**
  - **Validates: Requirements 7.3, 7.4**

## Notes

- 既存の動作は一切変更しない
- ディレクトリ構造とインポートパスのみを変更
- 各ステップ後にビルドが通ることを確認しながら進める
- Property tests validate build and test success after restructure
