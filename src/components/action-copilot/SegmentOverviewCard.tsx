import type { ScenarioResponse } from "@/types/action-copilot";
import { PriorityBadge } from "./PriorityBadge";

export function SegmentOverviewCard({
  scenario,
}: {
  scenario: ScenarioResponse;
}) {
  const score = scenario.riskOpportunityScore;
  return (
    <section className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
            Segment
          </p>
          <h2 className="mt-1 text-lg font-semibold leading-snug tracking-tight text-zinc-900">
            {scenario.segmentName}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <PriorityBadge level={scenario.priority} />
            <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
              {scenario.customerCount.toLocaleString()} customers
            </span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 rounded-lg border border-zinc-100 bg-zinc-50/80 p-4 lg:w-56">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-600">Score</span>
            <span className="font-semibold tabular-nums text-zinc-900">
              {score}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-zinc-200/80">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-500"
              style={{ width: `${score}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
