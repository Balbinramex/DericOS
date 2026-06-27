const CHECKOUT_ITEMS = [
  "Marcar recomendação principal como Done",
  "Revisar bloqueadores",
  "Criar próxima tarefa se necessário",
] as const;

export function DailyCheckoutCard() {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Checkout
      </p>
      <ul className="mt-5 space-y-3">
        {CHECKOUT_ITEMS.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm text-[var(--color-foreground)]"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--color-border)] bg-[var(--color-background)]" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
