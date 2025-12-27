# フィードバック機能 技術詳細

## 概要

ユーザーからのフィードバックをSupabase Edge Functionを通じてGmailに送信する機能。

---

## 開発中に発生した問題と対応

### 問題1: モーダルのオーバーレイが画面全体を覆わない

**症状**: モーダルを開くと、画面下部に隙間が空いてしまう

**原因**: モーダルが親コンポーネント（設定画面）内でレンダリングされており、親の`overflow-y-auto`の影響を受けていた

**対応**: React Portalを使用して`document.body`直下にレンダリングするように変更

```tsx
// Before: 親要素の影響を受ける
return (
  <ModalOverlay>...</ModalOverlay>
);

// After: body直下にレンダリング
return createPortal(
  <ModalOverlay>...</ModalOverlay>,
  document.body
);
```

### 問題2: フィードバック機能の配置場所

**症状**: `src/features/app/feedback/`として独立したフォルダを作成したが、設定画面専用の機能なのに分離されていた

**原因**: 機能の凝集性を考慮せずにフォルダを作成した

**対応**: `src/features/app/settings/`内に移動して集約

```
# Before（分散）
src/features/app/
├── feedback/          ← 独立していた
│   ├── api/
│   ├── components/
│   └── schemas/
└── settings/

# After（集約）
src/features/app/settings/
├── api/
│   └── feedbackApi.ts
├── components/
│   └── FeedbackSection.tsx
├── schemas/
│   └── feedbackSchema.ts
└── SettingsFeature.tsx
```

**設計原則**: 機能が特定の画面でのみ使用される場合、その画面のフォルダ内に配置する方が凝集性が高い

### 問題3: Zod v4のエラー構造の違い

**症状**: プロパティテストで`Cannot read properties of undefined (reading '0')`エラー

**原因**: Zod v4では`result.error.errors`ではなく`result.error.issues`を使用

**対応**: 両方に対応するコードに修正

```typescript
// Before
const firstError = result.error.errors[0];

// After
const issues = result.error.issues ?? result.error.errors ?? [];
const firstError = issues[0];
```

---

## 1. Supabase Edge Functions

### Edge Functionsとは

Supabase Edge
Functionsは、Denoランタイム上で動作するサーバーレス関数。Supabaseプロジェクトにデプロイして、APIエンドポイントとして利用できる。

### 特徴

- **Denoランタイム**: Node.jsではなくDenoで動作。TypeScriptをネイティブサポート
- **ESMインポート**: `https://esm.sh/` からモジュールを直接インポート
- **環境変数**: Supabase Dashboardで設定したSecretsにアクセス可能
- **CORS対応**: フロントエンドからの呼び出しにはCORS設定が必要

### ディレクトリ構造

```
supabase/
├── functions/
│   ├── _shared/           # 共通モジュール
│   │   └── cors.ts        # CORS設定
│   ├── send-feedback/     # フィードバック送信
│   │   └── index.ts
│   └── delete-user/       # ユーザー削除
│       └── index.ts
```

### 命名規則

- **ケバブケース**を使用（`send-feedback`、`delete-user`）
- フォルダ名がそのままエンドポイント名になる
- URLフレンドリーな形式が推奨

### 基本構造

```typescript
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";

Deno.serve(async (req) => {
  // 1. CORS対応（プリフライトリクエスト）
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // 2. 認証確認
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "認証が必要です" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 3. Supabaseクライアント作成（ユーザーのJWTを使用）
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      { global: { headers: { Authorization: authHeader } } }
    );

    // 4. ビジネスロジック
    // ...

    // 5. 成功レスポンス
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    // 6. エラーハンドリング
    return new Response(JSON.stringify({ error: "エラーが発生しました" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
```

### デプロイ

```bash
# 特定の関数をデプロイ
npx supabase functions deploy send-feedback

# すべての関数をデプロイ
npx supabase functions deploy
```

### 環境変数（Secrets）の設定

Supabase Dashboard > Project Settings > Edge Functions > Secrets で設定:

- `RESEND_API_KEY`: Resend APIキー
- `FEEDBACK_EMAIL_TO`: 送信先メールアドレス

---

## 2. Resend API

### Resendとは

開発者向けのメール送信API。シンプルなAPIでトランザクションメールを送信できる。

### 使用方法

```typescript
const response = await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${RESEND_API_KEY}`,
  },
  body: JSON.stringify({
    from: "Feedback <onboarding@resend.dev>",  // 送信元（検証済みドメインが必要）
    to: ["your-email@gmail.com"],               // 送信先
    subject: "件名",
    html: "<p>本文</p>",
  }),
});
```

### 注意点

- 無料プランでは `onboarding@resend.dev` からのみ送信可能
- 本番環境では独自ドメインの検証が必要

---

## 3. React Portal とモーダルレンダリング

### 問題

モーダルを親コンポーネント内でレンダリングすると、親の`overflow`や`z-index`の影響を受ける。

```tsx
// 問題のあるパターン
function SettingsPage() {
  return (
    <div className="overflow-y-auto"> {/* この設定がモーダルに影響 */}
      <FeedbackForm />  {/* モーダルがここにレンダリングされる */}
    </div>
  );
}
```

### 解決策: React Portal

`createPortal`を使用して、モーダルを`document.body`直下にレンダリングする。

```tsx
import { createPortal } from "react-dom";

function FeedbackModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 ...">
      {/* モーダルコンテンツ */}
    </div>,
    document.body  // body直下にレンダリング
  );
}
```

### Portalの利点

1. **CSSの影響を回避**: 親要素の`overflow`、`transform`、`z-index`の影響を受けない
2. **z-indexの管理が容易**: 常にDOMツリーの最上位に配置
3. **イベントバブリングは維持**: Reactのイベントシステムは通常通り動作

### モーダルコンポーネントの設計パターン

```tsx
// 1. オーバーレイ（背景）
function ModalOverlay({ children, onClose, zIndex = 50 }) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      style={{ zIndex }}
      onClick={(e) => {
        // 背景クリックで閉じる
        if (e.target === e.currentTarget && onClose) {
          onClose();
        }
      }}
    >
      {children}
    </div>
  );
}

// 2. コンテナ（モーダル本体）
function ModalContainer({ children, size = "md" }) {
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
  };

  return (
    <div className={`w-full ${sizeClasses[size]} rounded-3xl bg-white shadow-2xl`}>
      {children}
    </div>
  );
}

// 3. 使用例
function MyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return createPortal(
    <ModalOverlay onClose={onClose}>
      <ModalContainer size="md">
        <div className="p-8">
          {/* コンテンツ */}
        </div>
      </ModalContainer>
    </ModalOverlay>,
    document.body
  );
}
```

---

## 4. フロントエンドからEdge Functionの呼び出し

### Supabase Clientを使用

```typescript
import { supabase } from "@/api/supabase";

const { data, error } = await supabase.functions.invoke("send-feedback", {
  body: {
    feedbackType: "bug",
    message: "バグを見つけました",
  },
});
```

### 認証の自動付与

`supabase.functions.invoke`は、ログイン中のユーザーのJWTトークンを自動的にAuthorizationヘッダーに付与する。

---

## 5. バリデーション

### Zodスキーマ

```typescript
import { z } from "zod";

const feedbackDataSchema = z.object({
  feedbackType: z.enum(["bug", "feature", "improvement", "other"]),
  message: z
    .string()
    .min(1, "メッセージを入力してください")
    .max(2000, "メッセージは2000文字以内")
    .refine((val) => val.trim().length > 0, "メッセージを入力してください"),
});
```

### フロントエンドとバックエンドの両方でバリデーション

- **フロントエンド**: UX向上（即座にエラー表示）
- **バックエンド**: セキュリティ（不正リクエスト防止）

---

## 6. セキュリティ

### 入力サニタイズ

HTMLインジェクション防止のため、メール本文に含める前にエスケープ:

```typescript
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
```

### 認証確認

Edge Functionでは必ずAuthorizationヘッダーを確認し、未認証リクエストを拒否する。

---

## ファイル構成

```
src/features/app/settings/
├── api/
│   └── feedbackApi.ts           # API呼び出し
├── components/
│   ├── FeedbackSection.tsx      # フィードバックUI
│   ├── DangerZone.tsx
│   ├── LogoutSection.tsx
│   ├── ProfileSection.tsx
│   └── index.ts
├── schemas/
│   └── feedbackSchema.ts        # Zodスキーマ
├── hooks/
│   └── useSettings.ts
├── SettingsFeature.tsx
└── index.ts

supabase/functions/
├── _shared/
│   └── cors.ts                  # CORS設定
└── send-feedback/
    └── index.ts                 # Edge Function
```
