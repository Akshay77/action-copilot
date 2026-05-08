import type { ScenarioResponse } from "@/types/action-copilot";

export function AnswerBanner({
  prompt,
  scenario,
}: {
  prompt: string;
  scenario: ScenarioResponse;
}) {
  const typed = prompt.trim();
  const canonical = scenario.suggestedPrompt.trim();
  const isPresetMatch =
    typed === canonical || (typed === "" && canonical !== "");

  if (isPresetMatch) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-sm sm:px-5">
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800">
          {scenario.bannerLabel}
        </span>
        <span className="text-xs tabular-nums text-zinc-500">
          {scenario.customerCount.toLocaleString()} accounts
        </span>
      </div>
    );
  }

  const q = typed || canonical;
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-sm sm:px-5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">
        Your question
      </p>
      <p className="mt-1 text-sm font-medium leading-snug text-zinc-900">
        “{q}”
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-medium text-zinc-800">
          {scenario.bannerLabel}
        </span>
        <span className="text-zinc-300">·</span>
        <span>{scenario.customerCount.toLocaleString()} accounts</span>
      </div>
    </div>
  );
}
