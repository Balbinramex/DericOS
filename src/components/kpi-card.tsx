import type { KPI } from "@/types/deric-os";

interface KpiCardProps {
  kpi: KPI;
}

export function KpiCard({ kpi }: KpiCardProps) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)]">
        {kpi.label}
      </p>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--color-foreground)]">
        {kpi.value}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
        {kpi.trend}
      </p>
    </div>
  );
}

interface KpiGridProps {
  kpis: KPI[];
}

export function KpiGrid({ kpis }: KpiGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.label} kpi={kpi} />
      ))}
    </div>
  );
}
