import { Dropdown, type DropdownOption } from "@/components/Dropdown";
import { ModalContainer, ModalOverlay } from "@/components/Modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, MessageSquare, Send, X } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  FeedbackApiError,
  FeedbackValidationError,
  submitFeedback,
} from "../api/feedbackApi";
import {
  FEEDBACK_TYPES,
  feedbackDataSchema,
  feedbackTypeLabels,
  type FeedbackData,
  type FeedbackType,
} from "../schemas/feedbackSchema";

const feedbackTypeOptions: DropdownOption<FeedbackType>[] = FEEDBACK_TYPES.map(
  (type) => ({
    value: type,
    label: feedbackTypeLabels[type],
  })
);

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackData>({
    resolver: zodResolver(feedbackDataSchema),
    defaultValues: {
      feedbackType: "improvement",
      message: "",
    },
  });

  const onSubmit = async (data: FeedbackData) => {
    try {
      await submitFeedback(data);
      toast.success("フィードバックを送信しました");
      reset();
      onClose();
    } catch (error) {
      if (error instanceof FeedbackValidationError) {
        toast.error(error.message);
      } else if (error instanceof FeedbackApiError) {
        toast.error(error.message);
      } else {
        toast.error("フィードバックの送信に失敗しました");
      }
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      reset();
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <ModalOverlay onClose={handleClose}>
      <ModalContainer size="md">
        <div className="p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                フィードバック
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="rounded-xl p-2 transition-colors hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-[#3a3055]"
            >
              <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
            ご意見・ご要望をお聞かせください。より良いサービス改善に役立てます。
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                フィードバックの種類
              </label>
              <Controller
                name="feedbackType"
                control={control}
                render={({ field }) => (
                  <Dropdown
                    options={feedbackTypeOptions}
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                    placeholder="種類を選択"
                  />
                )}
              />
              {errors.feedbackType && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.feedbackType.message}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                メッセージ
              </label>
              <textarea
                id="message"
                {...register("message")}
                className="min-h-[120px] w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed transition-all focus:border-blue-300 focus:ring-2 focus:ring-blue-300/50 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100"
                placeholder="ご意見・ご要望をお書きください..."
                disabled={isSubmitting}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-3 text-sm font-medium text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    送信中...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    送信する
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                className="flex-1 rounded-xl bg-gray-100 px-6 py-3 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-200 disabled:opacity-50 dark:bg-[#3a3055] dark:text-gray-100 dark:hover:bg-[#4a4068]"
              >
                キャンセル
              </button>
            </div>
          </form>
        </div>
      </ModalContainer>
    </ModalOverlay>,
    document.body
  );
}

export function FeedbackSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:rounded-3xl md:p-8 dark:border-[#3d3358] dark:bg-[#252035]">
        <h2 className="text-foreground mb-4 flex items-center gap-3 text-xl md:text-2xl">
          <MessageSquare className="h-5 w-5 text-blue-500 md:h-6 md:w-6" />
          フィードバック
        </h2>
        <p className="text-muted-foreground mb-4 text-sm md:text-base">
          ご意見・ご要望をお聞かせください。より良いサービス改善に役立てます。
        </p>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-5 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg md:text-base"
        >
          <Send className="h-4 w-4 md:h-5 md:w-5" />
          フィードバックを送信
        </button>
      </div>

      <FeedbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
