import { z } from "zod";

const designItemSchema = z.object({
  title: z.string(),
  items: z.array(z.string()),
});

export const hobbitSchema = z
  .object({
    title: z.string().min(1, "タイトルを入力してください"),
    description: z.string().optional(),
    quadrant: z.enum(["design", "action", "hold_delete", "leave_action"]),
    designs: z.array(designItemSchema).optional(),
  })
  .refine(
    (data) => {
      if (data.quadrant === "action") {
        return (
          data.designs &&
          data.designs.length > 0 &&
          data.designs.some(
            (d) => d.title.trim() && d.items.some((i) => i.trim())
          )
        );
      }
      return true;
    },
    { message: "Action象限にはDesignが必要です", path: ["designs"] }
  );

export type HobbitFormData = z.infer<typeof hobbitSchema>;
