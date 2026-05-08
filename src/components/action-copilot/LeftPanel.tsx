"use client";

import { scenarios } from "@/data/scenarios";
import type { ScenarioResponse } from "@/types/action-copilot";

type HistoryItem = { prompt: string; scenarioId: string; at: number };

export function LeftPanel({
  prompt,
  setPrompt,
  onSubmit,
  onPickSuggested,
  history,
  onSelectHistory,
  loading,
}: {
  prompt: string;
  setPrompt: (v: string) => void;
  onSubmit: () => void;
  onPickSuggested: (scenario: ScenarioResponse) => void;
  history: HistoryItem[];
  onSelectHistory: (item: HistoryItem) => void;
  loading: boolean;
}) {
  return (
    <aside className="flex h-full min-h-0 flex-col border-r border-zinc-200/80 bg-white lg:bg-zinc-50/80">
      <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask in plain language…"
          rows={4}
          className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-zinc-900 shadow-sm outline-none placeholder:text-zinc-400 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-ring)]"
        />
        <button
          type="button"
          disabled={loading}
          onClick={onSubmit}
          className="mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Working…" : "Run"}
        </button>

        <div className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
            Demos
          </p>
          <ul className="mt-2 space-y-2">
            {scenarios.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => onPickSuggested(s)}
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-left text-sm leading-snug text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50 disabled:opacity-50"
                >
                  {s.suggestedPrompt}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
            Recent
          </p>
          {history.length === 0 ? (
            <p className="mt-2 text-sm text-zinc-400">None yet.</p>
          ) : (
            <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto">
              {history.map((h) => (
                <li key={`${h.at}-${h.scenarioId}`}>
                  <button
                    type="button"
                    onClick={() => onSelectHistory(h)}
                    className="w-full truncate rounded-md px-2 py-1.5 text-left text-xs text-zinc-600 transition hover:bg-zinc-100"
                  >
                    {h.prompt}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </aside>
  );
}
