import { QUADRANTS } from "@/domain";
import type { QuadrantType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, X } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { hobbitSchema, type HobbitFormData } from "../schemas/hobbitSchema";

// フォーム用のスタイルマッピング
const QUADRANT_STYLES: Record<
  QuadrantType,
  { bgColor: string; borderColor: string }
> = {
  design: { bgColor: "#FCE4EC", borderColor: "#F8BBD0" },
  action: { bgColor: "#E3F2FD", borderColor: "#90CAF9" },
  hold_delete: { bgColor: "#F3E5F5", borderColor: "#CE93D8" },
  leave_action: { bgColor: "#FFF9C4", borderColor: "#FFF59D" },
};

interface HobbitFormProps {
  initialQuadrant: QuadrantType;
  onSubmit: (data: {
    title: string;
    description?: string;
    quadrant: QuadrantType;
    designs?: Array<{ title: string; items: string[] }>;
  }) => void;
  onCancel: () => void;
}

export function HobbitForm({
  initialQuadrant,
  onSubmit,
  onCancel,
}: HobbitFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<HobbitFormData>({
    resolver: zodResolver(hobbitSchema),
    defaultValues: {
      title: "",
      description: "",
      quadrant: initialQuadrant,
      designs: initialQuadrant === "action" ? [{ title: "", items: [""] }] : [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "designs",
  });

  const quadrant = watch("quadrant");
  const designs = watch("designs");

  // actionに変更した時にdesignsが空なら初期値を追加
  const handleQuadrantChange = (newQuadrant: QuadrantType) => {
    setValue("quadrant", newQuadrant);
    if (newQuadrant === "action" && (!designs || designs.length === 0)) {
      setValue("designs", [{ title: "", items: [""] }]);
    }
  };

  const handleFormSubmit = (data: HobbitFormData) => {
    if (data.quadrant === "action" && data.designs) {
      const validDesigns = data.designs
        .filter((d) => d.title.trim() && d.items.some((i) => i.trim()))
        .map((d) => ({
          title: d.title.trim(),
          items: d.items.filter((i) => i.trim()),
        }));
      onSubmit({
        title: data.title.trim(),
        description: data.description?.trim() || undefined,
        quadrant: data.quadrant,
        designs: validDesigns,
      });
    } else {
      onSubmit({
        title: data.title.trim(),
        description: data.description?.trim() || undefined,
        quadrant: data.quadrant,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/60 bg-white/95 p-10 shadow-2xl backdrop-blur-md">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="tracking-tight text-gray-900">新規Hobbit</h2>
          <button
            onClick={onCancel}
            className="rounded-xl p-2.5 transition-colors hover:bg-gray-100/80"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="mb-6">
            <label
              htmlFor="title"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              タイトル
            </label>
            <input
              type="text"
              id="title"
              {...register("title")}
              className="w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="例: A機能を実装する"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-500">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="mb-6">
            <label
              htmlFor="description"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              説明（任意）
            </label>
            <textarea
              id="description"
              {...register("description")}
              className="min-h-[100px] w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base leading-relaxed tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="詳細な説明"
            />
          </div>

          <div className="mb-8">
            <label className="mb-4 block text-sm tracking-wide text-gray-700">
              象限
            </label>
            <div className="grid grid-cols-2 gap-4">
              {Object.values(QUADRANTS).map((q) => {
                const styles = QUADRANT_STYLES[q.id];
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleQuadrantChange(q.id)}
                    className={`rounded-2xl border-2 px-6 py-4 transition-all duration-300 ${
                      quadrant === q.id
                        ? "scale-105 shadow-lg ring-2 ring-offset-2"
                        : "shadow-sm hover:scale-[1.02]"
                    }`}
                    style={{
                      backgroundColor:
                        quadrant === q.id ? styles.bgColor : "white",
                      borderColor: styles.borderColor,
                    }}
                  >
                    <span className="text-base tracking-wide">{q.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {quadrant === "action" && (
            <div
              className="mb-8 rounded-2xl border-2 p-6 shadow-sm"
              style={{ backgroundColor: "#FCE4EC", borderColor: "#F8BBD0" }}
            >
              <div className="mb-5 flex items-center justify-between">
                <label className="text-sm tracking-wide text-gray-700">
                  Design（必須）
                </label>
                <button
                  type="button"
                  onClick={() => append({ title: "", items: [""] })}
                  className="flex items-center gap-2.5 rounded-xl border border-pink-200/50 bg-white px-5 py-2.5 text-sm tracking-wide shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
                >
                  <Plus className="h-4 w-4" />
                  <span>タスクを追加</span>
                </button>
              </div>

              <div className="space-y-5">
                {fields.map((field, designIndex) => (
                  <DesignItem
                    key={field.id}
                    designIndex={designIndex}
                    register={register}
                    control={control}
                    remove={() => remove(designIndex)}
                    canRemove={fields.length > 1}
                  />
                ))}
              </div>
              {errors.designs && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.designs.message || errors.designs.root?.message}
                </p>
              )}
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-8 py-4 text-base tracking-wide text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              作成
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 rounded-2xl bg-gray-100 px-8 py-4 text-base tracking-wide text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
            >
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DesignItem({
  designIndex,
  register,
  control,
  remove,
  canRemove,
}: {
  designIndex: number;
  register: any;
  control: any;
  remove: () => void;
  canRemove: boolean;
}) {
  const {
    fields,
    append,
    remove: removeItem,
  } = useFieldArray({
    control,
    name: `designs.${designIndex}.items`,
  });

  return (
    <div className="rounded-2xl border border-pink-200/50 bg-white/90 p-5 shadow-sm backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-3">
        <input
          type="text"
          {...register(`designs.${designIndex}.title`)}
          className="flex-1 rounded-xl border border-gray-200/50 px-5 py-3 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-pink-300/50"
          placeholder="タスク (必要な作業)"
        />
        {canRemove && (
          <button
            type="button"
            onClick={remove}
            className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mb-4 space-y-3">
        {fields.map((field, itemIndex) => (
          <div key={field.id} className="flex items-center gap-3">
            <input
              type="text"
              {...register(`designs.${designIndex}.items.${itemIndex}`)}
              className="flex-1 rounded-xl border border-gray-200/50 px-5 py-3 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-pink-300/50"
              placeholder="具体的な todo"
            />
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => removeItem(itemIndex)}
                className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => append("")}
        className="rounded-lg px-3 py-2 text-sm tracking-wide text-pink-600 transition-colors hover:bg-pink-50/50 hover:text-pink-700"
      >
        + 具体的な todo を追加
      </button>
    </div>
  );
}
