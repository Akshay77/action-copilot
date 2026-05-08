"use client";

import { filterOptions } from "@/data/filterOptions";
import type { CustomerRow } from "@/types/action-copilot";

export function AccountExplorerPanel({
  industry,
  setIndustry,
  segment,
  setSegment,
  geography,
  setGeography,
  productLine,
  setProductLine,
  rows,
  showingFallback,
}: {
  industry: string;
  setIndustry: (v: string) => void;
  segment: string;
  setSegment: (v: string) => void;
  geography: string;
  setGeography: (v: string) => void;
  productLine: string;
  setProductLine: (v: string) => void;
  rows: CustomerRow[];
  showingFallback: boolean;
}) {
  const filtersActive =
    industry !== "All industries" ||
    segment !== "All segments" ||
    geography !== "All regions" ||
    productLine !== "All products";

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-100 bg-zinc-100/50 px-4 py-3 sm:px-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect
            label="Industry"
            value={industry}
            onChange={setIndustry}
            options={filterOptions.industries}
          />
          <FilterSelect
            label="Segment"
            value={segment}
            onChange={setSegment}
            options={filterOptions.segments}
          />
          <FilterSelect
            label="Geography"
            value={geography}
            onChange={setGeography}
            options={filterOptions.geographies}
          />
          <FilterSelect
            label="Product line"
            value={productLine}
            onChange={setProductLine}
            options={filterOptions.productLines}
          />
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          {filtersActive ? (
            <>
              <span className="font-semibold text-[var(--accent)]">
                {rows.length}
              </span>{" "}
              rows
            </>
          ) : (
            <>{rows.length} rows</>
          )}
        </p>
      </div>

      {showingFallback && (
        <div
          role="status"
          className="border-b border-amber-200/80 bg-amber-50 px-4 py-2.5 text-sm text-amber-950 sm:px-5"
        >
          No match. Showing full sample; loosen filters.
        </div>
      )}

      <AccountTable rows={rows} />
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="text-xs font-medium text-zinc-600">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-sm text-zinc-900 shadow-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-ring)]"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function formatMoney(n: number): string {
  if (n >= 1000)
    return `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return `$${n}`;
}

function pct(n: number): string {
  return `${(n * 100).toFixed(0)}%`;
}

function AccountTable({ rows }: { rows: CustomerRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-100 bg-white">
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Customer ID
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Segment
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Industry
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Geography
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Product line
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Annual value
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Engagement
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Churn risk
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Complaints
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Renewal (d)
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Spend Δ
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Response
            </th>
            <th className="min-w-[160px] whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Recommended action
            </th>
            <th className="min-w-[160px] whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Primary signal
            </th>
            <th className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
              Conf.
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((r) => (
            <tr
              key={r.customer_id}
              className="bg-white transition-colors hover:bg-zinc-50/80"
            >
              <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-zinc-900">
                {r.customer_id}
              </td>
              <td className="max-w-[140px] truncate px-4 py-2.5 text-zinc-700">
                {r.segment_name}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                {r.industry}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                {r.geography}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 text-zinc-600">
                {r.product_line}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-900">
                {formatMoney(r.annual_value)}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-700">
                {r.engagement_score}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-700">
                {pct(r.churn_risk)}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-700">
                {r.complaint_count}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-600">
                {r.renewal_days ?? "-"}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-700">
                {pct(r.recent_spend_change)}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-700">
                {pct(r.campaign_response_score)}
              </td>
              <td className="max-w-[220px] px-4 py-2.5 text-xs leading-snug text-zinc-700">
                {r.recommended_action}
              </td>
              <td className="max-w-[200px] px-4 py-2.5 text-xs leading-snug text-zinc-500">
                {r.reason}
              </td>
              <td className="whitespace-nowrap px-4 py-2.5 tabular-nums text-zinc-700">
                {pct(r.confidence)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
