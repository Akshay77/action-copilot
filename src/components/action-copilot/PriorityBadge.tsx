import type { PriorityLevel } from "@/types/action-copilot";

const styles: Record<
  PriorityLevel,
  string
> = {
  Critical:
    "bg-rose-50 text-rose-800 ring-1 ring-inset ring-rose-200/80",
  High: "bg-amber-50 text-amber-900 ring-1 ring-inset ring-amber-200/80",
  Medium:
    "bg-sky-50 text-sky-900 ring-1 ring-inset ring-sky-200/80",
  Low: "bg-zinc-100 text-zinc-700 ring-1 ring-inset ring-zinc-200/80",
};

export function PriorityBadge({ level }: { level: PriorityLevel }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold tracking-wide ${styles[level]}`}
    >
      {level}
    </span>
  );
}
