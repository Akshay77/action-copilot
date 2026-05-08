import type { ScenarioResponse } from "@/types/action-copilot";

export function InsightSummaryCard({
  scenario,
}: {
  scenario: ScenarioResponse;
}) {
  return (
    <section className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
        Insight
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
        {scenario.insightSummary}
      </p>
    </section>
  );
}
