import type { ScenarioResponse } from "@/types/action-copilot";

export function SegmentSnapshotCard({
  scenario,
}: {
  scenario: ScenarioResponse;
}) {
  return (
    <section className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
        Snapshot
      </h2>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {scenario.segmentSnapshot.map((row) => (
          <div
            key={row.label}
            className="rounded-lg border border-zinc-100 bg-zinc-50/80 px-3 py-2.5"
          >
            <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
              {row.label}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-zinc-900">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
