import type { ReactNode } from "react";

/** "At a glance" definition list — clear, quotable facts for people and answer engines. */
export function FactList({ title = "At a glance", facts }: { title?: string; facts: { label: string; value: ReactNode }[] }) {
  return (
    <aside aria-label={title} className="border border-line bg-surface p-7 md:p-9">
      <h2 className="font-caps text-[0.72rem] uppercase tracking-[0.22em] text-gold-ink">{title}</h2>
      <dl className="mt-6 divide-y divide-line">
        {facts.map((f) => (
          <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="text-xs font-caps uppercase tracking-[0.14em] text-muted">{f.label}</dt>
            <dd className="text-[0.98rem] leading-7 text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
