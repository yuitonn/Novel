# Implementation Plan: Feedback Email

## Overview

Supabase Edge FunctionとResend
APIを使用して、ユーザーフィードバックをGmailに送信する機能を実装する。フロントエンドのフォームコンポーネント、バリデーションロジック、Edge
Functionを段階的に構築する。

## Tasks

- [x] 1. フィードバック機能の基盤セットアップ
  - [x] 1.1 フィードバック用のディレクトリ構造とスキーマを作成
    - `src/features/app/feedback/` ディレクトリを作成
    - `schemas/feedbackSchema.ts` にZodスキーマを定義
    - FeedbackType enum と FeedbackData 型を定義
    - _Requirements: 3.1, 3.2_
  - [x] 1.2 プロパティテスト: フィードバックデータのラウンドトリップ
    - **Property 7: Feedback data round-trip serialization**
    - **Validates: Requirements 3.4**
  - [x] 1.3 プロパティテスト: メッセージバリデーション
    - **Property 1: Message validation rejects whitespace-only inputs**
    - **Validates: Requirements 1.2, 3.1**
  - [x] 1.4 プロパティテスト: フィードバックタイプバリデーション
    - **Property 6: Feedback type validation**
    - **Validates: Requirements 3.2, 3.3**

- [x] 2. Edge Function の実装
  - [x] 2.1 send-feedback Edge Function を作成
    - `supabase/functions/send-feedback/index.ts` を作成
    - CORS対応、認証確認、リクエストボディのパース
    - 既存の `delete-user` Edge Function のパターンに従う
    - _Requirements: 2.1, 4.1, 4.3_
  - [x] 2.2 Resend APIを使用したメール送信ロジックを実装
    - Resend SDKを使用してメール送信
    - メールテンプレート（件名、本文）を作成
    - 環境変数: `RESEND_API_KEY`, `FEEDBACK_EMAIL_TO`
    - _Requirements: 2.1, 2.3, 2.5_
  - [x] 2.3 入力サニタイズとエラーハンドリングを実装
    - HTMLタグのエスケープ処理
    - 各種エラーレスポンス（400, 401, 500）
    - _Requirements: 2.2, 2.4, 4.2_
  - [x] 2.4 プロパティテスト: 認証ヘッダーバリデーション
    - **Property 8: Authentication header validation**
    - **Validates: Requirements 4.1, 4.3**
  - [x] 2.5 プロパティテスト: 入力サニタイズ
    - **Property 9: Input sanitization**
    - **Validates: Requirements 4.2**

- [x] 3. チェックポイント - Edge Function テスト
  - すべてのテストが通ることを確認
  - 質問があればユーザーに確認

- [x] 4. フロントエンドサービス層の実装
  - [x] 4.1 FeedbackService を作成
    - `src/features/app/feedback/api/feedbackApi.ts` を作成
    - Edge Function呼び出しロジック
    - バリデーション実行とエラーハンドリング
    - _Requirements: 1.3, 3.3_
  - [x] 4.2 プロパティテスト: 有効なフィードバック送信
    - **Property 2: Valid feedback triggers service call**
    - **Validates: Requirements 1.3**

- [x] 5. フィードバックフォームUIの実装
  - [x] 5.1 FeedbackForm コンポーネントを作成
    - `src/features/app/feedback/components/FeedbackForm.tsx` を作成
    - フィードバックタイプ選択（ドロップダウン）
    - メッセージ入力（テキストエリア）
    - 送信ボタンとローディング状態
    - _Requirements: 1.1, 1.5_
  - [x] 5.2 フォームのバリデーションとエラー表示を実装
    - react-hook-form + Zod resolver
    - バリデーションエラーメッセージ表示
    - 送信成功/失敗メッセージ表示
    - _Requirements: 1.2, 1.4_
  - [x] 5.3 設定画面にフィードバックフォームを統合
    - `SettingsFeature.tsx` にフィードバックセクションを追加
    - _Requirements: 1.1_

- [x] 6. チェックポイント - 統合テスト
  - すべてのテストが通ることを確認
  - フォームからメール送信までのE2Eフローを確認
  - 質問があればユーザーに確認

## Notes

- すべてのタスクは必須（プロパティテスト含む）
- Resend APIキーはSupabase Edge Function Secretsに設定が必要
- 送信先メールアドレスも環境変数で管理
- 既存の `delete-user` Edge Function のパターンを踏襲
