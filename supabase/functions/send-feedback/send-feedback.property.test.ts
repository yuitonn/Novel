import * as fc from "fast-check";
import { describe, expect, it } from "vitest";

// Edge Function内のロジックをテスト用に抽出
const FEEDBACK_TYPES = ["bug", "feature", "improvement", "other"] as const;
type FeedbackType = (typeof FEEDBACK_TYPES)[number];

interface FeedbackRequest {
  feedbackType: FeedbackType;
  message: string;
  userEmail?: string;
}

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

// 認証ヘッダーチェック関数
function checkAuthHeader(
  authHeader: string | null
): { valid: true } | { valid: false; status: 401 } {
  if (!authHeader) {
    return { valid: false, status: 401 };
  }
  return { valid: true };
}

/**
 * Feature: feedback-email
 * Property 8: Authentication header validation
 * Validates: Requirements 4.1, 4.3
 *
 * For any request without a valid Authorization header,
 * the Edge Function SHALL return a 401 status code.
 */
describe("Property 8: Authentication header validation", () => {
  it("should return 401 for null auth header", () => {
    fc.assert(
      fc.property(fc.constant(null), (authHeader) => {
        const result = checkAuthHeader(authHeader);
        expect(result.valid).toBe(false);
        if (!result.valid) {
          expect(result.status).toBe(401);
        }
      }),
      { numRuns: 100 }
    );
  });

  it("should accept any non-null auth header", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1 }).filter((s) => s.length > 0),
        (authHeader) => {
          const result = checkAuthHeader(authHeader);
          expect(result.valid).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: feedback-email
 * Property 9: Input sanitization
 * Validates: Requirements 4.2
 *
 * For any message containing HTML tags or script elements,
 * the sanitized output SHALL not contain executable HTML.
 */
describe("Property 9: Input sanitization", () => {
  const htmlTagsArb = fc.oneof(
    fc.constant("<script>alert('xss')</script>"),
    fc.constant("<img src=x onerror=alert('xss')>"),
    fc.constant("<div onclick=alert('xss')>click</div>"),
    fc.constant("</textarea><script>alert('xss')</script>"),
    fc
      .tuple(
        fc.constantFrom("<script>", "<img ", "<div ", "<a "),
        fc.string(),
        fc.constantFrom("</script>", ">", "/>")
      )
      .map(([open, content, close]) => `${open}${content}${close}`)
  );

  it("should escape all HTML special characters", () => {
    fc.assert(
      fc.property(htmlTagsArb, (maliciousInput) => {
        const sanitized = escapeHtml(maliciousInput);
        // Should not contain unescaped < or >
        expect(sanitized).not.toMatch(/<(?!amp;|lt;|gt;|quot;|#039;)/);
        expect(sanitized).not.toMatch(/(?<!&amp|&lt|&gt|&quot|&#039)>/);
      }),
      { numRuns: 100 }
    );
  });

  it("should escape script tags", () => {
    fc.assert(
      fc.property(
        fc.string().map((s) => `<script>${s}</script>`),
        (scriptTag) => {
          const sanitized = escapeHtml(scriptTag);
          expect(sanitized).not.toContain("<script>");
          expect(sanitized).not.toContain("</script>");
          expect(sanitized).toContain("&lt;script&gt;");
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should preserve non-HTML content", () => {
    fc.assert(
      fc.property(
        fc
          .string()
          .filter(
            (s) =>
              !s.includes("<") &&
              !s.includes(">") &&
              !s.includes("&") &&
              !s.includes('"') &&
              !s.includes("'")
          ),
        (safeInput) => {
          const sanitized = escapeHtml(safeInput);
          expect(sanitized).toBe(safeInput);
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: feedback-email
 * Property 4: Edge Function returns 400 for invalid requests
 * Validates: Requirements 2.2
 */
describe("Property 4: Edge Function returns 400 for invalid requests", () => {
  it("should reject requests with missing feedbackType", () => {
    fc.assert(
      fc.property(
        fc.record({
          message: fc
            .string({ minLength: 1 })
            .filter((s) => s.trim().length > 0),
        }),
        (body) => {
          const result = validateRequest(body);
          expect(result.valid).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should reject requests with missing message", () => {
    fc.assert(
      fc.property(
        fc.record({
          feedbackType: fc.constantFrom(...FEEDBACK_TYPES),
        }),
        (body) => {
          const result = validateRequest(body);
          expect(result.valid).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should reject requests with invalid feedbackType", () => {
    fc.assert(
      fc.property(
        fc.record({
          feedbackType: fc
            .string()
            .filter((s) => !FEEDBACK_TYPES.includes(s as FeedbackType)),
          message: fc
            .string({ minLength: 1 })
            .filter((s) => s.trim().length > 0),
        }),
        (body) => {
          const result = validateRequest(body);
          expect(result.valid).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should accept valid requests", () => {
    fc.assert(
      fc.property(
        fc.record({
          feedbackType: fc.constantFrom(...FEEDBACK_TYPES),
          message: fc
            .string({ minLength: 1, maxLength: 2000 })
            .filter((s) => s.trim().length > 0),
        }),
        (body) => {
          const result = validateRequest(body);
          expect(result.valid).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
});
