import { z } from "zod";

export const FEEDBACK_TYPES = [
  "bug",
  "feature",
  "improvement",
  "other",
] as const;

export type FeedbackType = (typeof FEEDBACK_TYPES)[number];

export const feedbackTypeLabels: Record<FeedbackType, string> = {
  bug: "バグ報告",
  feature: "機能リクエスト",
  improvement: "改善提案",
  other: "その他",
};

export const feedbackTypeSchema = z.enum(FEEDBACK_TYPES);

export const feedbackDataSchema = z.object({
  feedbackType: feedbackTypeSchema,
  message: z
    .string()
    .min(1, "メッセージを入力してください")
    .max(2000, "メッセージは2000文字以内で入力してください")
    .refine((val) => val.trim().length > 0, "メッセージを入力してください"),
  userEmail: z.string().email().optional(),
});

export type FeedbackData = z.infer<typeof feedbackDataSchema>;

export const validateFeedbackData = (data: unknown): FeedbackData => {
  return feedbackDataSchema.parse(data);
};

export const isValidFeedbackType = (type: string): type is FeedbackType => {
  return FEEDBACK_TYPES.includes(type as FeedbackType);
};

export const isValidMessage = (message: string): boolean => {
  return message.trim().length > 0 && message.length <= 2000;
};
