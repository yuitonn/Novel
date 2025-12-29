import type { ActionAreaConfig } from "../domain";

interface ActionProgressProps {
  config: ActionAreaConfig;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
}

export function ActionProgress({
  config,
  completedCount,
  totalCount,
  progressPercent,
}: ActionProgressProps) {
  return (
    <div className="mb-6">
      <h3 className={`mb-1 ${config.text}`}>{config.title}</h3>
      <p className={`tracking-wide ${config.subtext}`}>{config.description}</p>
      <div className="mt-4 flex items-center gap-4 text-sm">
        <span className={config.subtext}>
          進捗: {completedCount} / {totalCount}
        </span>
        <div className="h-2.5 max-w-xs flex-1 overflow-hidden rounded-full bg-gray-200/50 shadow-inner dark:bg-[#3a3055]">
          <div
            className={`h-2.5 rounded-full bg-gradient-to-r transition-all duration-500 ${config.button}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className={config.subtext}>{progressPercent}%</span>
      </div>
    </div>
  );
}
