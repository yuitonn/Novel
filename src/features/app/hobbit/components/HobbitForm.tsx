import { ModalContainer, ModalOverlay } from "@/components/Modal";
import { HOBBIT_AREAS } from "@/domain";
import { useTheme } from "@/hooks/useTheme";
import type { HobbitAreaType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, X } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { hobbitSchema, type HobbitFormData } from "../schemas/hobbitSchema";

interface HobbitFormProps {
  initialArea: HobbitAreaType;
  onSubmit: (data: {
    title: string;
    description?: string;
    area: HobbitAreaType;
    designs?: Array<{ title: string; items: string[] }>;
  }) => void;
  onCancel: () => void;
}

export function HobbitForm({
  initialArea,
  onSubmit,
  onCancel,
}: HobbitFormProps) {
  const { isDark } = useTheme();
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
      area: initialArea,
      designs: initialArea === "action" ? [{ title: "", items: [""] }] : [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "designs",
  });

  const area = watch("area"); // eslint-disable-line react-hooks/incompatible-library
  const designs = watch("designs");

  // actionに変更した時にdesignsが空なら初期値を追加
  const handleAreaChange = (newArea: HobbitAreaType) => {
    setValue("area", newArea);
    if (newArea === "action" && (!designs || designs.length === 0)) {
      setValue("designs", [{ title: "", items: [""] }]);
    }
  };

  const handleFormSubmit = (data: HobbitFormData) => {
    if (data.area === "action" && data.designs) {
      const validDesigns = data.designs
        .filter((d) => d.title.trim() && d.items.some((i) => i.trim()))
        .map((d) => ({
          title: d.title.trim(),
          items: d.items.filter((i) => i.trim()),
        }));
      onSubmit({
        title: data.title.trim(),
        description: data.description?.trim() || undefined,
        area: data.area,
        designs: validDesigns,
      });
    } else {
      onSubmit({
        title: data.title.trim(),
        description: data.description?.trim() || undefined,
        area: data.area,
      });
    }
  };

  return (
    <ModalOverlay onClose={onCancel}>
      <ModalContainer size="lg" className="p-10">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="tracking-tight text-gray-900 dark:text-gray-100">
            新規Hobbit
          </h2>
          <button
            onClick={onCancel}
            className="rounded-xl p-2.5 transition-colors hover:bg-gray-100/80 dark:hover:bg-[#3a3055]"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="mb-6">
            <label
              htmlFor="title"
              className="mb-3 block text-sm tracking-wide text-gray-700 dark:text-gray-300"
            >
              タイトル
            </label>
            <input
              type="text"
              id="title"
              {...register("title")}
              className="w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base tracking-wide text-gray-900 shadow-sm transition-all focus:ring-2 focus:ring-blue-300/50 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100"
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
              className="mb-3 block text-sm tracking-wide text-gray-700 dark:text-gray-300"
            >
              説明（任意）
            </label>
            <textarea
              id="description"
              {...register("description")}
              className="min-h-[100px] w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base leading-relaxed tracking-wide text-gray-900 shadow-sm transition-all focus:ring-2 focus:ring-blue-300/50 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100"
              placeholder="詳細な説明"
            />
          </div>

          <div className="mb-8">
            <label className="mb-4 block text-sm tracking-wide text-gray-700 dark:text-gray-300">
              象限
            </label>
            <div className="grid grid-cols-2 gap-4">
              {Object.values(HOBBIT_AREAS).map((q) => {
                const isSelected = area === q.id;
                // ダークモード用の背景色
                const darkBgColors: Record<string, string> = {
                  design: "rgba(194, 24, 91, 0.15)",
                  action: "rgba(30, 64, 175, 0.15)",
                  hold_delete: "rgba(88, 28, 135, 0.15)",
                  leave_action: "rgba(120, 53, 15, 0.15)",
                };
                const bgColor = isSelected
                  ? isDark
                    ? darkBgColors[q.id]
                    : q.colors.bg
                  : isDark
                    ? "#3a3055"
                    : "white";

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleAreaChange(q.id)}
                    className={`rounded-2xl border-2 px-6 py-4 transition-all duration-300 ${
                      isSelected
                        ? "scale-105 shadow-lg ring-2 ring-offset-2 dark:ring-offset-[#252035]"
                        : "shadow-sm hover:scale-[1.02]"
                    }`}
                    style={{
                      backgroundColor: bgColor,
                      borderColor: q.colors.border,
                    }}
                  >
                    <span className="text-base tracking-wide dark:text-gray-100">
                      {q.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {area === "action" && (
            <div
              className="mb-8 rounded-2xl border-2 p-6 shadow-sm"
              style={{
                backgroundColor: HOBBIT_AREAS.design.colors.bg,
                borderColor: HOBBIT_AREAS.design.colors.border,
              }}
            >
              <div className="mb-5 flex items-center justify-between">
                <label className="text-sm tracking-wide text-gray-700">
                  Design（必須）
                </label>
                <button
                  type="button"
                  onClick={() => append({ title: "", items: [""] })}
                  className="flex items-center gap-2.5 rounded-xl border border-pink-200/50 bg-white px-5 py-2.5 text-sm tracking-wide shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md dark:border-pink-500/30 dark:bg-[#1a1525] dark:text-gray-100"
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
              className="flex-1 rounded-2xl bg-gray-100 px-8 py-4 text-base tracking-wide text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md dark:bg-[#3a3055] dark:text-gray-100"
            >
              キャンセル
            </button>
          </div>
        </form>
      </ModalContainer>
    </ModalOverlay>
  );
}

import type { Control, FieldArrayPath, UseFormRegister } from "react-hook-form";

function DesignItem({
  designIndex,
  register,
  control,
  remove,
  canRemove,
}: {
  designIndex: number;
  register: UseFormRegister<HobbitFormData>;
  control: Control<HobbitFormData>;
  remove: () => void;
  canRemove: boolean;
}) {
  const {
    fields,
    append,
    remove: removeItem,
  } = useFieldArray({
    control,
    name: `designs.${designIndex}.items` as FieldArrayPath<HobbitFormData>,
  });

  return (
    <div className="rounded-2xl border border-pink-200/50 bg-white/90 p-5 shadow-sm backdrop-blur-sm dark:border-pink-500/30 dark:bg-[#1a1525]/90">
      <div className="mb-4 flex items-center gap-3">
        <input
          type="text"
          {...register(`designs.${designIndex}.title`)}
          className="flex-1 rounded-xl border border-gray-200/50 px-5 py-3 text-base tracking-wide text-gray-900 shadow-sm transition-all focus:ring-2 focus:ring-pink-300/50 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100"
          placeholder="タスク (必要な作業)"
        />
        {canRemove && (
          <button
            type="button"
            onClick={remove}
            className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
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
              {...register(
                `designs.${designIndex}.items.${itemIndex}` as const
              )}
              className="flex-1 rounded-xl border border-gray-200/50 px-5 py-3 text-base tracking-wide text-gray-900 shadow-sm transition-all focus:ring-2 focus:ring-pink-300/50 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100"
              placeholder="具体的な todo"
            />
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => removeItem(itemIndex)}
                className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() =>
          append("" as unknown as { title: string; items: string[] })
        }
        className="rounded-lg px-3 py-2 text-sm tracking-wide text-pink-600 transition-colors hover:bg-pink-50/50 hover:text-pink-700 dark:text-pink-400 dark:hover:bg-pink-900/20"
      >
        + 具体的な todo を追加
      </button>
    </div>
  );
}
