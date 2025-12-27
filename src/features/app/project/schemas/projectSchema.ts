import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(1, "プロジェクト名を入力してください"),
  do: z.string().min(1, "達成したいことを入力してください"),
});

export type ProjectFormData = z.infer<typeof projectSchema>;
