import { z } from "zod";

export const designSchema = z.object({
  title: z.string().min(1, "タイトルを入力してください"),
  description: z.string().optional(),
  items: z
    .array(z.string())
    .refine((items) => items.some((item) => item.trim()), {
      message: "少なくとも1つのチェックリスト項目を入力してください",
    }),
});

export type DesignFormData = z.infer<typeof designSchema>;
