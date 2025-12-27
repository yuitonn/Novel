# Requirements Document

## Introduction

ユーザーからのフィードバックをSupabase Edge
Functionを通じて指定されたGmailアドレスに送信する機能。アプリケーション内でユーザーがフィードバックを入力し、送信ボタンを押すとEdge
Functionが呼び出され、メールが送信される。

## Glossary

- **Feedback_Form**: ユーザーがフィードバックを入力するためのUIコンポーネント
- **Edge_Function**: Supabaseのサーバーレス関数で、メール送信処理を実行する
- **Feedback_Service**: フロントエンドからEdge Functionを呼び出すサービス層
- **Email_Provider**: メール送信を行う外部サービス（Resend）

## Requirements

### Requirement 1: フィードバック入力フォーム

**User Story:** As a user, I want to submit feedback through a form, so that I can share my thoughts about the
application.

#### Acceptance Criteria

1. WHEN a user opens the feedback form, THE Feedback_Form SHALL display input fields for feedback type and message
2. WHEN a user attempts to submit an empty message, THE Feedback_Form SHALL prevent submission and display a validation
   error
3. WHEN a user submits valid feedback, THE Feedback_Form SHALL send the data to the Edge_Function and display a success
   message
4. IF the Edge_Function returns an error, THEN THE Feedback_Form SHALL display an appropriate error message to the user
5. WHILE feedback is being submitted, THE Feedback_Form SHALL display a loading indicator and disable the submit button

### Requirement 2: Edge Function メール送信

**User Story:** As a system administrator, I want feedback to be sent to my Gmail, so that I can review user feedback
efficiently.

#### Acceptance Criteria

1. WHEN the Edge_Function receives a valid feedback request, THE Edge_Function SHALL send an email to the configured
   Gmail address
2. WHEN the Edge_Function receives a request with missing required fields, THE Edge_Function SHALL return a 400 error
   with a descriptive message
3. WHEN the email is sent successfully, THE Edge_Function SHALL return a 200 response with a success message
4. IF the Email_Provider fails to send the email, THEN THE Edge_Function SHALL return a 500 error with an error message
5. THE Edge_Function SHALL include the feedback type, message, and timestamp in the email body

### Requirement 3: フィードバックデータの検証

**User Story:** As a developer, I want feedback data to be validated, so that only valid data is processed and sent.

#### Acceptance Criteria

1. THE Feedback_Service SHALL validate that the message field is not empty or whitespace-only
2. THE Feedback_Service SHALL validate that the feedback type is one of the predefined types
3. WHEN validation fails, THE Feedback_Service SHALL return a descriptive error without calling the Edge_Function
4. FOR ALL valid feedback objects, serializing then deserializing SHALL produce an equivalent object (round-trip
   property)

### Requirement 4: セキュリティとレート制限

**User Story:** As a system administrator, I want to protect the feedback endpoint, so that it cannot be abused.

#### Acceptance Criteria

1. THE Edge_Function SHALL verify that requests include valid authentication headers
2. THE Edge_Function SHALL sanitize all input data before including it in the email
3. IF an unauthenticated request is received, THEN THE Edge_Function SHALL return a 401 error
