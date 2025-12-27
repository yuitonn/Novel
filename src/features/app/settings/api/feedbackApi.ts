import { supabase } from "@/api/supabase";
import {
  feedbackDataSchema,
  type FeedbackData,
} from "../schemas/feedbackSchema";

export interface FeedbackResponse {
  success: boolean;
  message: string;
}

export interface FeedbackError {
  error: string;
}

export class FeedbackValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FeedbackValidationError";
  }
}

export class FeedbackApiError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "FeedbackApiError";
  }
}

export const validateFeedback = (
  data: unknown
): { valid: true; data: FeedbackData } | { valid: false; error: string } => {
  const result = feedbackDataSchema.safeParse(data);
  if (!result.success) {
    const firstError = result.error.issues[0];
    return {
      valid: false,
      error: firstError?.message ?? "バリデーションエラー",
    };
  }
  return { valid: true, data: result.data };
};

export const submitFeedback = async (
  data: FeedbackData
): Promise<FeedbackResponse> => {
  const validation = validateFeedback(data);
  if (!validation.valid) {
    throw new FeedbackValidationError(validation.error);
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new FeedbackApiError("ログインが必要です", 401);
  }

  const { data: responseData, error } = await supabase.functions.invoke<
    FeedbackResponse | FeedbackError
  >("send-feedback", {
    body: {
      feedbackType: validation.data.feedbackType,
      message: validation.data.message,
      userEmail: session.user.email,
    },
  });

  if (error) {
    // レート制限エラーの場合
    if (error.message?.includes("429") || error.message?.includes("送信制限")) {
      throw new FeedbackApiError(
        "送信制限に達しました。しばらく時間をおいてから再度お試しください",
        429
      );
    }
    throw new FeedbackApiError(
      error.message || "フィードバックの送信に失敗しました",
      500
    );
  }

  if (!responseData) {
    throw new FeedbackApiError("レスポンスがありません", 500);
  }

  if ("error" in responseData) {
    throw new FeedbackApiError(responseData.error, 400);
  }

  return responseData;
};
