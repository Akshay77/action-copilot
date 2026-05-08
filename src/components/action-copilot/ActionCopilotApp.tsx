"use client";

import { useCallback, useMemo, useState } from "react";
import { scenarios } from "@/data/scenarios";
import { matchesFilters } from "@/data/filterOptions";
import { matchScenarioByPrompt, getScenarioById } from "@/lib/matchScenario";
import type { ScenarioResponse } from "@/types/action-copilot";
import { AppHeader } from "./AppHeader";
import { LeftPanel } from "./LeftPanel";
import { AnswerBanner } from "./AnswerBanner";
import { SegmentOverviewCard } from "./SegmentOverviewCard";
import { InsightSummaryCard } from "./InsightSummaryCard";
import { SegmentSnapshotCard } from "./SegmentSnapshotCard";
import { RecommendedActionsCard } from "./RecommendedActionsCard";
import { WhyThisActionCard } from "./WhyThisActionCard";
import { ExpectedImpactCard } from "./ExpectedImpactCard";
import { ExportButtons } from "./ExportButtons";
import { AccountExplorerPanel } from "./AccountExplorerPanel";
import { ExtensionSection } from "./ExtensionSection";
import { LoadingInsightSkeleton } from "./LoadingInsightSkeleton";

const LOAD_MS = 1400;

type HistoryItem = { prompt: string; scenarioId: string; at: number };
type ResultTab = "actions" | "accounts";

function applyScenarioFilters(s: ScenarioResponse) {
  return {
    industry: s.defaultFilters.industry,
    segment: s.defaultFilters.segment,
    geography: s.defaultFilters.geography,
    productLine: s.defaultFilters.productLine,
  };
}

function filtersNarrowed(
  industry: string,
  segment: string,
  geography: string,
  productLine: string
): boolean {
  return (
    industry !== "All industries" ||
    segment !== "All segments" ||
    geography !== "All regions" ||
    productLine !== "All products"
  );
}

export function ActionCopilotApp() {
  const initial = scenarios[0];
  const [prompt, setPrompt] = useState(initial.suggestedPrompt);
  const [activeScenario, setActiveScenario] = useState<ScenarioResponse>(initial);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [resultTab, setResultTab] = useState<ResultTab>("actions");

  const [industry, setIndustry] = useState(
    () => applyScenarioFilters(initial).industry
  );
  const [segment, setSegment] = useState(
    () => applyScenarioFilters(initial).segment
  );
  const [geography, setGeography] = useState(
    () => applyScenarioFilters(initial).geography
  );
  const [productLine, setProductLine] = useState(
    () => applyScenarioFilters(initial).productLine
  );

  const runWithScenario = useCallback(
    (next: ScenarioResponse, nextPrompt: string, pushHistory: boolean) => {
      setLoading(true);
      setResultTab("actions");
      const f = applyScenarioFilters(next);
      setIndustry(f.industry);
      setSegment(f.segment);
      setGeography(f.geography);
      setProductLine(f.productLine);
      setPrompt(nextPrompt);
      window.setTimeout(() => {
        setActiveScenario(next);
        setLoading(false);
        if (pushHistory) {
          setHistory((prev) => {
            const item: HistoryItem = {
              prompt: nextPrompt,
              scenarioId: next.id,
              at: Date.now(),
            };
            const rest = prev.filter((p) => p.prompt !== nextPrompt);
            return [item, ...rest].slice(0, 8);
          });
        }
      }, LOAD_MS);
    },
    []
  );

  const onSubmit = useCallback(() => {
    const matched = matchScenarioByPrompt(prompt);
    runWithScenario(matched, prompt.trim() || matched.suggestedPrompt, true);
  }, [prompt, runWithScenario]);

  const onPickSuggested = useCallback(
    (s: ScenarioResponse) => {
      runWithScenario(s, s.suggestedPrompt, true);
    },
    [runWithScenario]
  );

  const onSelectHistory = useCallback((h: HistoryItem) => {
    const s = getScenarioById(h.scenarioId);
    if (s) runWithScenario(s, h.prompt, false);
  }, [runWithScenario]);

  const filteredRows = useMemo(() => {
    return activeScenario.customers.filter((r) =>
      matchesFilters(r, industry, segment, geography, productLine)
    );
  }, [activeScenario, industry, segment, geography, productLine]);

  const tableRows = filteredRows.length ? filteredRows : activeScenario.customers;
  const showingFallback = filteredRows.length === 0;

  const filtersOn = useMemo(
    () => filtersNarrowed(industry, segment, geography, productLine),
    [industry, segment, geography, productLine]
  );

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100/80">
      <AppHeader />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1 min-h-0 flex-col lg:flex-row">
        <div className="w-full shrink-0 lg:w-[360px] xl:w-[380px]">
          <LeftPanel
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={onSubmit}
            onPickSuggested={onPickSuggested}
            history={history}
            onSelectHistory={onSelectHistory}
            loading={loading}
          />
        </div>

        <main className="flex min-h-[65vh] flex-1 flex-col overflow-hidden border-t border-zinc-200/80 bg-gradient-to-b from-zinc-100 to-zinc-50/80 lg:min-h-0 lg:border-l lg:border-t-0">
          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {loading ? (
              <LoadingInsightSkeleton />
            ) : (
              <div className="mx-auto flex max-w-4xl flex-col gap-6">
                <AnswerBanner prompt={prompt} scenario={activeScenario} />

                <div className="flex flex-col gap-5">
                  <div
                    className="grid grid-cols-2 gap-3 sm:gap-4"
                    role="tablist"
                    aria-label="View"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={resultTab === "actions"}
                      id="tab-actions"
                      onClick={() => setResultTab("actions")}
                      className={`flex min-h-[4.5rem] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 sm:min-h-[5rem] sm:gap-4 sm:px-5 ${
                        resultTab === "actions"
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white ring-2 ring-[var(--accent)] ring-offset-2"
                          : "border-zinc-200 bg-white text-zinc-900 hover:border-zinc-300"
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${
                          resultTab === "actions"
                            ? "bg-white/15 text-white"
                            : "bg-[var(--accent-soft)] text-[var(--accent)]"
                        }`}
                        aria-hidden
                      >
                        <svg
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.75}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                          />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-base font-bold leading-tight sm:text-lg">
                          Next actions
                        </span>
                        <span
                          className={`mt-0.5 block text-xs font-medium ${
                            resultTab === "actions"
                              ? "text-white/75"
                              : "text-zinc-500"
                          }`}
                        >
                          Plan
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={resultTab === "accounts"}
                      id="tab-accounts"
                      onClick={() => setResultTab("accounts")}
                      className={`relative flex min-h-[4.5rem] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 sm:min-h-[5rem] sm:gap-4 sm:px-5 ${
                        resultTab === "accounts"
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white ring-2 ring-[var(--accent)] ring-offset-2"
                          : filtersOn
                            ? "border-[var(--accent)]/40 bg-white text-zinc-900 ring-1 ring-[var(--accent)]/25"
                            : "border-zinc-200 bg-white text-zinc-900 hover:border-zinc-300"
                      }`}
                    >
                      {filtersOn && resultTab !== "accounts" ? (
                        <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[var(--accent)]" />
                      ) : null}
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${
                          resultTab === "accounts"
                            ? "bg-white/15 text-white"
                            : "bg-[var(--accent-soft)] text-[var(--accent)]"
                        }`}
                        aria-hidden
                      >
                        <svg
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.75}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 5h16v4H4V5zm0 6h16v8H4v-8zm0 10h16v4H4v-4z"
                          />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-base font-bold leading-tight sm:text-lg">
                          Accounts
                        </span>
                        <span
                          className={`mt-0.5 block text-xs font-medium ${
                            resultTab === "accounts"
                              ? "text-white/75"
                              : "text-zinc-500"
                          }`}
                        >
                          Sample rows
                        </span>
                      </span>
                    </button>
                  </div>

                  <div
                    role="tabpanel"
                    aria-labelledby="tab-actions"
                    hidden={resultTab !== "actions"}
                    className={
                      resultTab !== "actions" ? "hidden" : "flex flex-col gap-5"
                    }
                  >
                    <SegmentOverviewCard scenario={activeScenario} />
                    <InsightSummaryCard scenario={activeScenario} />
                    <SegmentSnapshotCard scenario={activeScenario} />
                    <RecommendedActionsCard
                      actions={activeScenario.recommendedActions}
                    />
                    <WhyThisActionCard text={activeScenario.whyThisAction} />
                    <ExpectedImpactCard metrics={activeScenario.expectedImpact} />
                    <ExportButtons scenario={activeScenario} prompt={prompt} />
                  </div>

                  <div
                    role="tabpanel"
                    aria-labelledby="tab-accounts"
                    hidden={resultTab !== "accounts"}
                    className={resultTab !== "accounts" ? "hidden" : ""}
                  >
                    <AccountExplorerPanel
                      industry={industry}
                      setIndustry={setIndustry}
                      segment={segment}
                      setSegment={setSegment}
                      geography={geography}
                      setGeography={setGeography}
                      productLine={productLine}
                      setProductLine={setProductLine}
                      rows={tableRows}
                      showingFallback={showingFallback}
                    />
                  </div>
                </div>

                <ExtensionSection />
                <footer className="pb-6 pt-2 text-center text-[11px] text-zinc-400">
                  Sample data · runs in the browser only
                </footer>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
