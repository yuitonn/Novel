import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { projectSchema, type ProjectFormData } from "../schemas/projectSchema";

interface ProjectFormProps {
  onSubmit: (data: ProjectFormData) => void;
  onCancel: () => void;
}

export function ProjectForm({ onSubmit, onCancel }: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: "", do: "" },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
      <div className="dark:border-dark-border dark:bg-dark-sidebar/95 w-full max-w-lg rounded-3xl border border-white/60 bg-white/95 p-10 shadow-2xl backdrop-blur-md">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="dark:text-dark-text tracking-tight text-gray-900">
            新規プロジェクト
          </h2>
          <button
            onClick={onCancel}
            className="dark:hover:bg-dark-hover rounded-xl p-2.5 transition-colors hover:bg-gray-100/80"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-6">
            <label
              htmlFor="name"
              className="mb-3 block text-sm tracking-wide text-gray-700 dark:text-gray-300"
            >
              プロジェクト名
            </label>
            <input
              type="text"
              id="name"
              {...register("name")}
              className="dark:border-dark-border dark:bg-dark-bg dark:text-dark-text w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base tracking-wide text-gray-900 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="例: プログラミング学習"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="mb-8">
            <label
              htmlFor="do"
              className="mb-3 block text-sm tracking-wide text-gray-700 dark:text-gray-300"
            >
              達成したいこと
            </label>
            <textarea
              id="do"
              {...register("do")}
              className="dark:border-dark-border dark:bg-dark-bg dark:text-dark-text min-h-[140px] w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base leading-relaxed tracking-wide text-gray-900 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="例: フロントエンドエンジニアとして転職する"
            />
            {errors.do && (
              <p className="mt-1 text-sm text-red-500">{errors.do.message}</p>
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
              className="dark:bg-dark-hover dark:text-dark-text flex-1 rounded-2xl bg-gray-100 px-8 py-4 text-base tracking-wide text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
            >
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
