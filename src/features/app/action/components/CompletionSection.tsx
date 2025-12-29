import { Sparkles } from "lucide-react";
import type { ActionAreaConfig } from "../domain";

interface CompletionSectionProps {
  config: ActionAreaConfig;
  isReleased: boolean;
  onComplete: () => void;
}

export function CompletionSection({
  config,
  isReleased,
  onComplete,
}: CompletionSectionProps) {
  return (
    <div className="mt-8 rounded-3xl border border-green-200/50 bg-gradient-to-r from-green-50 to-emerald-50 p-8 text-center shadow-md dark:border-green-500/20 dark:from-green-900/30 dark:to-emerald-900/20">
      <div className="mb-4 flex items-center justify-center gap-3 text-green-700 dark:text-green-400">
        <Sparkles className="h-7 w-7" />
        <h3>すべてのタスクが完了しました!</h3>
      </div>
      <p className="mb-6 tracking-wide text-green-600 dark:text-green-400">
        {isReleased
          ? "素晴らしい！完全完了して振り返りを記録しましょう。"
          : "素晴らしい！完了して次のステップに進みましょう。"}
      </p>
      <button
        onClick={onComplete}
        className={`bg-gradient-to-r px-8 py-4 ${config.button} rounded-2xl tracking-wide text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}
      >
        {config.completeButton}
      </button>
    </div>
  );
}
