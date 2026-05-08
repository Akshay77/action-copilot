export function AppHeader() {
  return (
    <header className="border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
            Action Copilot
          </h1>
          <span className="text-zinc-300">·</span>
          <p className="text-sm text-zinc-500">
            Next-best-action intelligence
          </p>
        </div>
      </div>
    </header>
  );
}
