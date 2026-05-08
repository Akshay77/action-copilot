import type { ImpactMetric } from "@/types/action-copilot";

export function ExpectedImpactCard({ metrics }: { metrics: ImpactMetric[] }) {
  return (
    <section className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
        Impact
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-zinc-100 bg-zinc-50/60 p-3"
          >
            <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
              {m.label}
            </p>
            <p className="mt-0.5 text-lg font-semibold tracking-tight text-zinc-900">
              {m.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
