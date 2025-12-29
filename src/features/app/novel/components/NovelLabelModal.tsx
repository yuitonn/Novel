import { ModalContainer, ModalOverlay } from "@/components/Modal";
import { getLabelList } from "@/domain";
import type { Novel, NovelLabelType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  novelLabelSchema,
  type NovelLabelFormData,
} from "../schemas/novelSchema";

interface NovelLabelModalProps {
  designId: string;
  hobbitId: string;
  onClose: () => void;
  onCreateNovel: (novel: Novel) => void;
}

export function NovelLabelModal({
  designId,
  hobbitId,
  onClose,
  onCreateNovel,
}: NovelLabelModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<NovelLabelFormData>({
    resolver: zodResolver(novelLabelSchema),
    defaultValues: { note: "" },
  });

  const selectedLabel = watch("label"); // eslint-disable-line react-hooks/incompatible-library

  const onSubmit = (data: NovelLabelFormData) => {
    const newNovel: Novel = {
      id: crypto.randomUUID(),
      designId,
      hobbitId,
      label: data.label as NovelLabelType,
      note: data.note?.trim() || undefined,
      content: "",
      isPublished: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onCreateNovel(newNovel);
    onClose();
  };

  return (
    <ModalOverlay onClose={onClose} zIndex={100001}>
      <ModalContainer size="md">
        <div
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between border-b border-gray-200/50 p-5 dark:border-[#3d3358]">
            <div>
              <h2 className="mb-1 text-gray-900 dark:text-gray-100">
                振り返りを記録
              </h2>
              <p className="text-sm tracking-wide text-gray-600 dark:text-gray-400">
                完了おめでとうございます！
              </p>
            </div>
            <button
              onClick={onClose}
              className="rounded-xl p-2 transition-colors hover:bg-gray-100 dark:hover:bg-[#3a3055]"
            >
              <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-5">
            <div className="mb-5">
              <label className="mb-2 block tracking-wide text-gray-700 dark:text-gray-300">
                ラベルを選択
              </label>
              <div className="grid grid-cols-2 gap-2">
                {getLabelList().map((label) => (
                  <button
                    key={label.id}
                    type="button"
                    onClick={() =>
                      setValue("label", label.id as NovelLabelFormData["label"])
                    }
                    style={
                      selectedLabel === label.id
                        ? {
                            backgroundColor: label.colors.bg,
                            color: label.colors.text,
                            borderColor: label.colors.border,
                          }
                        : undefined
                    }
                    className={`rounded-xl border px-3 py-2.5 tracking-wide transition-all duration-200 ${
                      selectedLabel === label.id
                        ? "scale-105 border-2 shadow-lg"
                        : "border-gray-200 bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 hover:scale-105 hover:from-gray-200 hover:to-gray-100 dark:border-[#3d3358] dark:from-[#3a3055] dark:to-[#252035] dark:text-gray-100 dark:hover:from-[#4a4068] dark:hover:to-[#3a3055]"
                    }`}
                  >
                    {label.label}
                  </button>
                ))}
              </div>
              {errors.label && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.label.message}
                </p>
              )}
            </div>

            <div className="mb-5">
              <label
                htmlFor="note"
                className="mb-2 block tracking-wide text-gray-700 dark:text-gray-300"
              >
                メモ（任意）
              </label>
              <textarea
                id="note"
                {...register("note")}
                className="min-h-[100px] w-full resize-none rounded-xl border border-gray-300 px-4 py-3 tracking-wide focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100"
                placeholder="気づきや学びを記録しましょう"
              />
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="submit"
                disabled={!selectedLabel}
                className={`w-full rounded-xl px-5 py-3 tracking-wide transition-all duration-200 ${
                  selectedLabel
                    ? "bg-gradient-to-r from-blue-500 to-blue-400 text-white hover:scale-105 hover:shadow-lg"
                    : "cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-[#3d3358] dark:text-gray-500"
                }`}
              >
                記録する
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-2.5 tracking-wide text-gray-600 transition-all duration-200 hover:bg-gray-50 dark:border-[#3d3358] dark:bg-[#3a3055] dark:text-gray-100 dark:hover:bg-[#4a4068]"
              >
                後で記録する
              </button>
            </div>
          </form>
        </div>
      </ModalContainer>
    </ModalOverlay>
  );
}
