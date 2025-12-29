import { ModalContainer, ModalOverlay } from "@/components/Modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, X } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { designSchema, type DesignFormData } from "../schemas/designSchema";

interface DesignFormProps {
  onSubmit: (data: {
    title: string;
    description?: string;
    items: string[];
  }) => void;
  onCancel: () => void;
}

export function DesignForm({ onSubmit, onCancel }: DesignFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<DesignFormData>({
    resolver: zodResolver(designSchema),
    defaultValues: { title: "", description: "", items: [""] },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items" as never,
  });

  const handleFormSubmit = (data: DesignFormData) => {
    const validItems = data.items.filter((item) => item.trim());
    onSubmit({
      title: data.title.trim(),
      description: data.description?.trim() || undefined,
      items: validItems,
    });
  };

  return (
    <ModalOverlay onClose={onCancel}>
      <ModalContainer size="lg">
        <div className="sticky top-0 flex items-center justify-between rounded-t-3xl border-b border-gray-200/50 bg-white/95 p-8 backdrop-blur-md dark:border-[#3d3358] dark:bg-[#252035]">
          <h2 className="tracking-tight text-gray-900 dark:text-gray-100">
            新規Design
          </h2>
          <button
            onClick={onCancel}
            className="rounded-xl p-2.5 transition-colors hover:bg-gray-100/80 dark:hover:bg-dark-hover"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-8">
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
              placeholder="タスク (必要な作業)"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-500">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="mb-8">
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
              placeholder="手順、条件、疑問点など"
            />
          </div>

          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <label className="text-sm tracking-wide text-gray-700 dark:text-gray-300">
                チェックリスト
              </label>
              <button
                type="button"
                onClick={() => append("")}
                className="flex items-center gap-2 rounded-xl border border-blue-200/50 bg-gradient-to-r from-blue-50 to-blue-100/50 px-5 py-2.5 text-sm tracking-wide text-blue-600 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md dark:border-blue-500/30 dark:from-blue-900/30 dark:to-blue-800/20 dark:text-blue-400"
              >
                <Plus className="h-4 w-4" />
                <span>具体的な todo を追加</span>
              </button>
            </div>

            <div className="space-y-3">
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-3">
                  <input
                    type="text"
                    {...register(`items.${index}`)}
                    className="flex-1 rounded-2xl border border-gray-200/50 bg-white px-5 py-3.5 text-base tracking-wide text-gray-900 shadow-sm transition-all focus:ring-2 focus:ring-blue-300/50 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100"
                    placeholder="具体的な todo"
                  />
                  {fields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {errors.items && (
              <p className="mt-2 text-sm text-red-500">
                {errors.items.message}
              </p>
            )}
          </div>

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
              className="flex-1 rounded-2xl bg-gray-100 px-8 py-4 text-base tracking-wide text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md dark:bg-[#3a3055] dark:text-gray-100 dark:hover:bg-dark-active"
            >
              キャンセル
            </button>
          </div>
        </form>
      </ModalContainer>
    </ModalOverlay>
  );
}
