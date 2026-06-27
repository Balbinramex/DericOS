import { IntegrationCard } from "@/components/integration-card";
import { PerformancePausedNotice } from "@/components/performance-paused-notice";
import { getPerformanceIntegrationStatus } from "@/integrations/performance/adapter";

export async function PerformanceStatusCard() {
  const status = await getPerformanceIntegrationStatus();

  const metrics = [
    { label: "Sono", value: `${status.sleepHours}h` },
    { label: "Sleep score", value: status.sleepScore },
    { label: "HRV", value: status.hrv },
    { label: "FC repouso", value: status.restingHeartRate },
    { label: "Stress", value: status.stress },
    { label: "Readiness", value: status.readiness },
  ];

  return (
    <IntegrationCard
      title="Deric Performance OS"
      healthStatus={status.healthStatus}
      lastSyncAt={status.lastSyncAt}
    >
      <PerformancePausedNotice />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2"
          >
            <p className="text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
              {metric.label}
            </p>
            <p className="mt-1 text-sm font-semibold tabular-nums text-[var(--color-foreground)]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-[var(--color-muted)]">
        <span className="font-medium text-[var(--color-foreground)]">
          Treino:{" "}
        </span>
        {status.trainingRecommendation}
      </p>
    </IntegrationCard>
  );
}
