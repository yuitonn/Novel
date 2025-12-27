# Design Document: Feedback Email

## Overview

ユーザーフィードバックをSupabase Edge
Functionを通じてGmailに送信する機能の設計。フロントエンドのフィードバックフォームからEdge Functionを呼び出し、Resend
APIを使用してメールを送信する。

## Architecture

```mermaid
sequenceDiagram
    participant User
    participant FeedbackForm
    participant FeedbackService
    participant EdgeFunction
    participant Resend
    participant Gmail

    User->>FeedbackForm: フィードバック入力
    FeedbackForm->>FeedbackService: submitFeedback(data)
    FeedbackService->>FeedbackService: validate(data)
    FeedbackService->>EdgeFunction: POST /send-feedback
    EdgeFunction->>EdgeFunction: 認証確認
    EdgeFunction->>EdgeFunction: データサニタイズ
    EdgeFunction->>Resend: send email
    Resend->>Gmail: deliver email
    Resend-->>EdgeFunction: success
    EdgeFunction-->>FeedbackService: 200 OK
    FeedbackService-->>FeedbackForm: success
    FeedbackForm-->>User: 送信完了メッセージ
```

## Components and Interfaces

### 1. FeedbackForm Component

フィードバック入力UIコンポーネント。設定画面内に配置。

```typescript
interface FeedbackFormProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

interface FeedbackFormState {
  feedbackType: FeedbackType;
  message: string;
  isSubmitting: boolean;
  error: string | null;
  success: boolean;
}
```

### 2. FeedbackService

Edge Functionとの通信を担当するサービス層。

```typescript
interface FeedbackService {
  submitFeedback(data: FeedbackData): Promise<FeedbackResponse>;
}

interface FeedbackData {
  feedbackType: FeedbackType;
  message: string;
  userEmail?: string;
}

interface FeedbackResponse {
  success: boolean;
  message: string;
}
```

### 3. Edge Function: send-feedback

メール送信を実行するサーバーレス関数。

```typescript
// Request body
interface SendFeedbackRequest {
  feedbackType: FeedbackType;
  message: string;
  userEmail?: string;
}

// Response
interface SendFeedbackResponse {
  success: boolean;
  message: string;
}
```

## Data Models

### FeedbackType Enum

```typescript
type FeedbackType =
  | 'bug'           // バグ報告
  | 'feature'       // 機能リクエスト
  | 'improvement'   // 改善提案
  | 'other';        // その他
```

### FeedbackData Schema

```typescript
import { z } from 'zod';

const feedbackTypeSchema = z.enum(['bug', 'feature', 'improvement', 'other']);

const feedbackDataSchema = z.object({
  feedbackType: feedbackTypeSchema,
  message: z.string()
    .min(1, 'メッセージを入力してください')
    .max(2000, 'メッセージは2000文字以内で入力してください')
    .refine(
      (val) => val.trim().length > 0,
      'メッセージを入力してください'
    ),
  userEmail: z.string().email().optional(),
});

type FeedbackData = z.infer<typeof feedbackDataSchema>;
```

### Email Template

```typescript
interface EmailContent {
  to: string;
  subject: string;
  html: string;
}

// Email subject format
const subject = `[Feedback] ${feedbackTypeLabel}: ${truncatedMessage}`;

// Email body includes:
// - Feedback type
// - User email (if provided)
// - Message content
// - Timestamp
```

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a
formal statement about what the system should do. Properties serve as the bridge between human-readable specifications
and machine-verifiable correctness guarantees._

### Property 1: Message validation rejects whitespace-only inputs

_For any_ string composed entirely of whitespace characters (spaces, tabs, newlines), the validation function SHALL
reject it and return a validation error without calling the Edge Function.

**Validates: Requirements 1.2, 3.1**

### Property 2: Valid feedback triggers service call

_For any_ valid FeedbackData object (non-empty message, valid feedback type), submitting the feedback SHALL result in
exactly one call to the Edge Function with the correct payload.

**Validates: Requirements 1.3**

### Property 3: Edge Function sends email for valid requests

_For any_ authenticated request with valid FeedbackData, the Edge Function SHALL call the email provider's send method
with the configured recipient address.

**Validates: Requirements 2.1**

### Property 4: Edge Function returns 400 for invalid requests

_For any_ request missing required fields (feedbackType or message), the Edge Function SHALL return a 400 status code
with an error message describing the missing field.

**Validates: Requirements 2.2**

### Property 5: Email body contains required fields

_For any_ valid feedback submission, the generated email body SHALL contain the feedback type, the complete message
content, and a valid ISO timestamp.

**Validates: Requirements 2.5**

### Property 6: Feedback type validation

_For any_ string that is not one of ['bug', 'feature', 'improvement', 'other'], the validation function SHALL reject it
and return a validation error.

**Validates: Requirements 3.2, 3.3**

### Property 7: Feedback data round-trip serialization

_For any_ valid FeedbackData object, serializing to JSON and then deserializing SHALL produce an object equivalent to
the original.

**Validates: Requirements 3.4**

### Property 8: Authentication header validation

_For any_ request without a valid Authorization header, the Edge Function SHALL return a 401 status code without
processing the request body.

**Validates: Requirements 4.1, 4.3**

### Property 9: Input sanitization

_For any_ message containing HTML tags or script elements, the sanitized output SHALL not contain executable HTML or
JavaScript when included in the email body.

**Validates: Requirements 4.2**

## Error Handling

### Frontend Errors

| Error Type       | User Message                                   | Action                     |
| ---------------- | ---------------------------------------------- | -------------------------- |
| Validation Error | 入力内容を確認してください                     | フォームにエラー表示       |
| Network Error    | 通信エラーが発生しました。再度お試しください   | 再試行ボタン表示           |
| Auth Error       | ログインが必要です                             | ログイン画面へリダイレクト |
| Server Error     | 送信に失敗しました。しばらく後にお試しください | エラーメッセージ表示       |

### Edge Function Errors

| Status Code | Condition               | Response                                      |
| ----------- | ----------------------- | --------------------------------------------- |
| 400         | Missing required fields | `{ error: "必須項目が不足しています" }`       |
| 401         | No/invalid auth header  | `{ error: "認証が必要です" }`                 |
| 500         | Email send failure      | `{ error: "メール送信に失敗しました" }`       |
| 500         | Unexpected error        | `{ error: "予期しないエラーが発生しました" }` |

## Testing Strategy

### Unit Tests

- FeedbackForm コンポーネントのレンダリング
- バリデーション関数の境界値テスト
- エラーハンドリングの各ケース

### Property-Based Tests

Property-based testing library: **fast-check** (TypeScript)

各プロパティテストは最低100回のイテレーションで実行。

テストファイル構成:

- `src/features/app/feedback/feedback.property.test.ts` - フロントエンドプロパティテスト
- `supabase/functions/send-feedback/send-feedback.test.ts` - Edge Functionテスト

### Integration Tests

- フォーム送信からEdge Function呼び出しまでのE2Eフロー
- 認証状態による動作の違い
