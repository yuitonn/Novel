import { z } from "zod";

export const novelLabelSchema = z.object({
  label: z.enum(["学んだ", "挑戦", "リトライ", "分析", "達成", "感謝"], {
    required_error: "ラベルを選択してください",
  }),
  note: z.string().optional(),
});

export type NovelLabelFormData = z.infer<typeof novelLabelSchema>;
