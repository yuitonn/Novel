import type { Hobbit } from "@/types";
import type { ActionAreaConfig } from "../domain";

interface ActionHeaderProps {
  hobbit: Hobbit;
  config: ActionAreaConfig;
}

export function ActionHeader({ hobbit, config }: ActionHeaderProps) {
  return (
    <div
      className={`bg-gradient-to-r ${config.gradient} border backdrop-blur-sm ${config.border} mb-8 rounded-3xl p-8 shadow-md`}
    >
      <div className="mb-3 flex items-start justify-between">
        <h2 className={config.text}>{hobbit.title}</h2>
        <div
          className={`rounded-full bg-white/80 px-4 py-2 text-sm tracking-wide shadow-sm ${config.badge} border`}
        >
          {config.label}
          {hobbit.status === "released" && " (リリース済)"}
        </div>
      </div>
      {hobbit.description && (
        <p className={`${config.subtext} leading-relaxed tracking-wide`}>
          {hobbit.description}
        </p>
      )}
    </div>
  );
}
