interface NotesCardProps {
  notes: string;
}

export function NotesCard({ notes }: NotesCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Notas
      </p>
      <textarea
        readOnly
        value={notes}
        rows={5}
        className="mt-5 w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm leading-relaxed text-[var(--color-muted)] outline-none"
      />
    </section>
  );
}
