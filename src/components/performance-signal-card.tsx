import {
  getHealthBadgeClassName,
  getHealthBadgeLabel,
} from "@/lib/integration-health";
import { getIntegrationSyncMessage } from "@/lib/command-center-insight";
import type { PerformanceIntegrationStatus } from "@/integrations/performance/types";

interface PerformanceSignalCardProps {
  status: PerformanceIntegrationStatus;
}

export function PerformanceSignalCard({ status }: PerformanceSignalCardProps) {
  const metrics = [
    { label: "Readiness", value: status.readiness },
    { label: "Sono", value: `${status.sleepHours}h` },
    { label: "HRV", value: status.hrv },
  ];

  return (
    <article className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 lg:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
          Performance OS
        </p>
        <span
          className={`rounded-md px-2 py-0.5 text-xs font-medium ${getHealthBadgeClassName(status.healthStatus)}`}
        >
          {getHealthBadgeLabel(status.healthStatus)}
        </span>
      </div>

      <ul className="mt-5 space-y-3">
        {metrics.map((metric) => (
          <li
            key={metric.label}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-[var(--color-muted)]">{metric.label}</span>
            <span className="font-semibold tabular-nums text-[var(--color-foreground)]">
              {metric.value}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-[var(--color-muted)]">
        <span className="font-medium text-[var(--color-foreground)]">
          Treino:{" "}
        </span>
        {status.trainingRecommendation}
      </p>

      <p className="mt-4 text-xs text-[var(--color-muted)]">
        {getIntegrationSyncMessage(status.healthStatus)}
      </p>
    </article>
  );
}
