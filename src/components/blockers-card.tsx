interface BlockersCardProps {
  blockers: string;
}

export function BlockersCard({ blockers }: BlockersCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Blockers
      </p>
      <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
        {blockers}
      </p>
    </section>
  );
}
