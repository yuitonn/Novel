# Implementation Plan: Auth Refactoring

## Overview

認証機能をZustand + react-hook-form +
zodを活用したベストプラクティスな設計にリファクタリングする。既存機能を維持しながら、段階的に移行する。

## Tasks

- [x] 1. Auth Storeの作成
  - [x] 1.1 Zustandストアの型定義とストア作成
    - AuthScreen discriminated union型を定義
    - useAuthStoreを作成
    - 画面遷移アクションを実装
    - _Requirements: 1.1, 1.2, 1.3, 1.4_
  - [x] 1.2 Auth Storeのプロパティテスト
    - **Property 1: Auth Store State Consistency**
    - **Property 3: Store Reset Idempotence**
    - **Validates: Requirements 1.1, 1.2, 1.4**

- [x] 2. Zodスキーマの拡張
  - [x] 2.1 forgotPasswordSchemaとresetPasswordSchemaを追加
    - forgotPasswordSchema（メールのみ）
    - resetPasswordSchema（パスワード + 確認、一致チェック）
    - _Requirements: 2.3, 2.4_

- [x] 3. 画面コンポーネントの作成
  - [x] 3.1 LoginScreenコンポーネント作成
    - useFormでログインフォーム管理
    - AuthStoreから状態取得
    - _Requirements: 3.1_
  - [x] 3.2 SignupScreenコンポーネント作成
    - useFormでサインアップフォーム管理
    - _Requirements: 3.2_
  - [x] 3.3 ForgotPasswordModalコンポーネント作成
    - useFormでパスワードリセットリクエストフォーム管理
    - _Requirements: 3.3_
  - [x] 3.4 ResetPasswordScreenコンポーネント作成
    - useFormで新パスワード設定フォーム管理
    - _Requirements: 3.4_
  - [x] 3.5 EmailSentScreenコンポーネント作成
    - signup/reset両方の目的に対応
    - _Requirements: 3.5_
  - [x] 3.6 PasswordChangedScreenコンポーネント作成
    - _Requirements: 3.6_
  - [x] 3.7 LinkErrorScreenコンポーネント作成
    - _Requirements: 3.7_

- [x] 4. Checkpoint - コンポーネント作成完了
  - Ensure all components compile without errors, ask the user if questions arise.

- [x] 5. useAuthフックのリファクタリング
  - [x] 5.1 useAuthをAuthStore使用に移行
    - useStateを削除
    - AuthStoreのアクションを使用
    - フォームハンドラーを簡素化
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_
  - [x] 5.2 アクション成功時の遷移テスト
    - **Property 4: Action Success Triggers Correct Transition**
    - **Validates: Requirements 4.5, 5.2, 5.3, 5.4, 5.5**

- [x] 6. AuthFeatureの統合
  - [x] 6.1 AuthFeatureを新しい画面コンポーネントで再構成
    - AuthStoreのscreen状態に基づいて画面を切り替え
    - 既存のロジックを各画面コンポーネントに移動
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

- [x] 7. Checkpoint - 統合完了
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. クリーンアップ
  - [x] 8.1 不要なコードの削除
    - 旧useAuthの未使用コードを削除
    - 重複したコンポーネントを削除
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

- [x] 9. Final Checkpoint
  - Ensure all tests pass and functionality works as expected, ask the user if questions arise.
  - ✅ 全テスト通過（46 passed, 8 skipped）
  - ✅ 既存テストにuseSupabaseAuthモックを追加して修正完了

## Notes

- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
