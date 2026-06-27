import type { DailySummary } from "@/lib/execution-engine";

interface DailySummaryCardProps {
  summary: DailySummary;
}

export function DailySummaryCard({ summary }: DailySummaryCardProps) {
  const items = [
    { label: "Projetos ativos", value: summary.activeProjects },
    { label: "Tarefas abertas", value: summary.openTasks },
    { label: "Tarefas concluídas", value: summary.completedTasks },
    { label: "Recomendação atual", value: summary.recommendationLabel, wide: true },
  ];

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Resumo
      </p>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item.label}
            className={`flex items-start justify-between gap-4 text-sm ${item.wide ? "flex-col sm:flex-row sm:items-center" : ""}`}
          >
            <span className="text-[var(--color-muted)]">{item.label}</span>
            <span
              className={`font-medium text-[var(--color-foreground)] ${item.wide ? "text-left sm:max-w-[60%] sm:text-right" : "tabular-nums"}`}
            >
              {item.value}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
