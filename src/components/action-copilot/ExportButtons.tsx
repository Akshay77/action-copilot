"use client";

import type { ScenarioResponse } from "@/types/action-copilot";

function downloadText(filename: string, body: string) {
  const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function buildCampaignBrief(scenario: ScenarioResponse, prompt: string): string {
  const lines = [
    `CAMPAIGN BRIEF: ${scenario.segmentName}`,
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    "",
    "Source prompt",
    prompt,
    "",
    "Objective",
    scenario.insightSummary,
    "",
    "Audience",
    `Segment: ${scenario.segmentName}`,
    `Estimated audience: ${scenario.customerCount.toLocaleString()} accounts`,
    `Priority: ${scenario.priority} · Risk/opportunity score: ${scenario.riskOpportunityScore}`,
    "",
    "Recommended plays",
    ...scenario.recommendedActions.map(
      (a, i) =>
        `${i + 1}. ${a.title}\n   Confidence ${(a.confidence * 100).toFixed(0)}% · ${a.expectedImpact}`
    ),
    "",
    "Expected impact (summary)",
    ...scenario.expectedImpact.map((m) => `${m.label}: ${m.value}. ${m.detail}`),
    "",
    "Messaging guardrails",
    scenario.whyThisAction,
  ];
  return lines.join("\n");
}

function buildCrmNote(scenario: ScenarioResponse, prompt: string): string {
  return [
    `CRM NOTE: ${scenario.segmentName}`,
    `Logged: ${new Date().toLocaleString()}`,
    "",
    `Related ask: ${prompt}`,
    "",
    "Summary for account owners:",
    scenario.insightSummary,
    "",
    "Next best actions:",
    ...scenario.recommendedActions.map(
      (a, i) => `${i + 1}. ${a.title} (${(a.confidence * 100).toFixed(0)}% confidence)`
    ),
    "",
    "Why:",
    scenario.whyThisAction,
    "",
    "Impact framing:",
    ...scenario.expectedImpact.map((m) => `• ${m.label}: ${m.value} (${m.detail})`),
  ].join("\n");
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export function ExportButtons({
  scenario,
  prompt,
}: {
  scenario: ScenarioResponse;
  prompt: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/80 p-4">
      <p className="text-xs font-medium text-zinc-700">Export</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            downloadText(
              `campaign-brief-${scenario.id}.txt`,
              buildCampaignBrief(scenario, prompt)
            )
          }
          title="Download campaign brief as plain text"
          aria-label="Download campaign brief as a text file"
          className="inline-flex items-center gap-2 rounded-lg border-2 border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-sm transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
        >
          <DownloadIcon className="shrink-0 text-zinc-500" />
          <span className="text-left">
            <span className="block">Campaign brief</span>
            <span className="text-[11px] font-normal text-zinc-500">
              For marketing / campaign planning
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() =>
            downloadText(
              `crm-note-${scenario.id}.txt`,
              buildCrmNote(scenario, prompt)
            )
          }
          title="Download CRM note as plain text"
          aria-label="Download CRM note as a text file"
          className="inline-flex items-center gap-2 rounded-lg border-2 border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-sm transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
        >
          <DownloadIcon className="shrink-0 text-zinc-500" />
          <span className="text-left">
            <span className="block">CRM note</span>
            <span className="text-[11px] font-normal text-zinc-500">
              Short summary for CRM / owners
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
