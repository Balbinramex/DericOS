interface DecisionsCardProps {
  decisions: string[];
}

export function DecisionsCard({ decisions }: DecisionsCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Decisions
      </p>
      <ul className="mt-5 space-y-3">
        {decisions.map((decision) => (
          <li
            key={decision}
            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-muted)]"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
            {decision}
          </li>
        ))}
      </ul>
    </section>
  );
}
