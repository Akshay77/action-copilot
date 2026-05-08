export function WhyThisActionCard({ text }: { text: string }) {
  return (
    <section className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold tracking-tight text-zinc-900">
        Why
      </h2>
      <p className="mt-3 border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed text-zinc-600">
        {text}
      </p>
    </section>
  );
}
