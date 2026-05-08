export function LoadingInsightSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
        <div className="h-4 w-1/3 rounded bg-zinc-200" />
        <div className="mt-4 space-y-2">
          <div className="h-3 w-full rounded bg-zinc-100" />
          <div className="h-3 w-5/6 rounded bg-zinc-100" />
          <div className="h-3 w-4/6 rounded bg-zinc-100" />
        </div>
      </div>
      <div className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
        <div className="h-4 w-1/4 rounded bg-zinc-200" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-14 rounded-lg bg-zinc-100" />
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
        <div className="h-4 w-1/3 rounded bg-zinc-200" />
        <div className="mt-4 space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-lg bg-zinc-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
