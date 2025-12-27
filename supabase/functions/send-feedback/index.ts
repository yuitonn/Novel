import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";

// ============================================
// Rate Limiting
// ============================================

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1時間
const RATE_LIMIT_MAX_REQUESTS = 5; // 1時間に5回まで

// メモリベースのレート制限（Edge Functionのインスタンスごと）
// 注意: 複数インスタンスがある場合は完全ではないが、基本的な保護として有効
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(userId: string): {
  allowed: boolean;
  remaining: number;
  resetAt: number;
} {
  const now = Date.now();
  const record = rateLimitMap.get(userId);

  // 古いエントリをクリーンアップ
  if (record && record.resetAt < now) {
    rateLimitMap.delete(userId);
  }

  const current = rateLimitMap.get(userId);

  if (!current) {
    // 新規エントリ
    const resetAt = now + RATE_LIMIT_WINDOW_MS;
    rateLimitMap.set(userId, { count: 1, resetAt });
    return { allowed: true, remaining: RATE_LIMIT_MAX_REQUESTS - 1, resetAt };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    // 制限超過
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }

  // カウント増加
  current.count++;
  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX_REQUESTS - current.count,
    resetAt: current.resetAt,
  };
}

// ============================================
// Feedback Types
// ============================================

const FEEDBACK_TYPES = ["bug", "feature", "improvement", "other"] as const;
type FeedbackType = (typeof FEEDBACK_TYPES)[number];

interface FeedbackRequest {
  feedbackType: FeedbackType;
  message: string;
  userEmail?: string;
}

const feedbackTypeLabels: Record<FeedbackType, string> = {
  bug: "バグ報告",
  feature: "機能リクエスト",
  improvement: "改善提案",
  other: "その他",
};

// HTMLエスケープ関数
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// バリデーション関数
function validateRequest(
  body: unknown
): { valid: true; data: FeedbackRequest } | { valid: false; error: string } {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "リクエストボディが不正です" };
  }

  const { feedbackType, message, userEmail } = body as Record<string, unknown>;

  if (!feedbackType || typeof feedbackType !== "string") {
    return { valid: false, error: "フィードバックタイプが必要です" };
  }

  if (!FEEDBACK_TYPES.includes(feedbackType as FeedbackType)) {
    return { valid: false, error: "無効なフィードバックタイプです" };
  }

  if (!message || typeof message !== "string") {
    return { valid: false, error: "メッセージが必要です" };
  }

  if (message.trim().length === 0) {
    return { valid: false, error: "メッセージを入力してください" };
  }

  if (message.length > 2000) {
    return {
      valid: false,
      error: "メッセージは2000文字以内で入力してください",
    };
  }

  return {
    valid: true,
    data: {
      feedbackType: feedbackType as FeedbackType,
      message: message.trim(),
      userEmail: typeof userEmail === "string" ? userEmail : undefined,
    },
  };
}

Deno.serve(async (req) => {
  // CORS対応
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // 認証確認
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "認証が必要です" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // ユーザー認証
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      { global: { headers: { Authorization: authHeader } } }
    );

    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser();

    if (userError || !user) {
      return new Response(JSON.stringify({ error: "認証が必要です" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // レート制限チェック
    const rateLimit = checkRateLimit(user.id);
    if (!rateLimit.allowed) {
      const resetDate = new Date(rateLimit.resetAt);
      return new Response(
        JSON.stringify({
          error: `送信制限に達しました。${resetDate.toLocaleTimeString("ja-JP")}以降に再度お試しください`,
        }),
        {
          status: 429,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
            "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
            "X-RateLimit-Remaining": String(rateLimit.remaining),
            "X-RateLimit-Reset": String(Math.floor(rateLimit.resetAt / 1000)),
          },
        }
      );
    }

    // リクエストボディのパース
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "リクエストボディが不正です" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // バリデーション
    const validation = validateRequest(body);
    if (!validation.valid) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { feedbackType, message, userEmail } = validation.data;

    // メール送信
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const feedbackEmailTo = Deno.env.get("FEEDBACK_EMAIL_TO");

    if (!resendApiKey || !feedbackEmailTo) {
      console.error(
        "Missing environment variables: RESEND_API_KEY or FEEDBACK_EMAIL_TO"
      );
      return new Response(JSON.stringify({ error: "メール設定が不正です" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const timestamp = new Date().toISOString();
    const sanitizedMessage = escapeHtml(message);
    const sanitizedEmail = userEmail ? escapeHtml(userEmail) : "未設定";

    const emailHtml = `
      <h2>フィードバックを受信しました</h2>
      <p><strong>タイプ:</strong> ${feedbackTypeLabels[feedbackType]}</p>
      <p><strong>ユーザーメール:</strong> ${sanitizedEmail}</p>
      <p><strong>受信日時:</strong> ${timestamp}</p>
      <hr>
      <p><strong>メッセージ:</strong></p>
      <pre style="white-space: pre-wrap; background: #f5f5f5; padding: 10px; border-radius: 4px;">${sanitizedMessage}</pre>
    `;

    const truncatedMessage =
      message.length > 50 ? message.substring(0, 50) + "..." : message;
    const emailSubject = `[Feedback] ${feedbackTypeLabels[feedbackType]}: ${truncatedMessage}`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "Feedback <onboarding@resend.dev>",
        to: [feedbackEmailTo],
        subject: emailSubject,
        html: emailHtml,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = await resendResponse.text();
      console.error("Resend API error:", errorData);
      return new Response(
        JSON.stringify({ error: "メール送信に失敗しました" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "フィードバックを送信しました",
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
          "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
          "X-RateLimit-Remaining": String(rateLimit.remaining),
          "X-RateLimit-Reset": String(Math.floor(rateLimit.resetAt / 1000)),
        },
      }
    );
  } catch (error) {
    console.error("Unexpected error:", error);
    return new Response(
      JSON.stringify({ error: "予期しないエラーが発生しました" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
