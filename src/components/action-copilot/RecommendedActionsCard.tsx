import type { RecommendedActionItem } from "@/types/action-copilot";

export function RecommendedActionsCard({
  actions,
}: {
  actions: RecommendedActionItem[];
}) {
  return (
    <section className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
        Actions
      </h2>
      <ul className="mt-4 space-y-4">
        {actions.map((action, i) => (
          <li
            key={action.title}
            className="relative rounded-lg border border-zinc-100 bg-gradient-to-b from-white to-zinc-50/50 p-4"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug text-zinc-900">
                  {action.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {action.explanation}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-zinc-500">
                  <span className="tabular-nums">
                    {(action.confidence * 100).toFixed(0)}% conf
                  </span>
                  <span className="text-zinc-300">·</span>
                  <span className="min-w-0">{action.expectedImpact}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
