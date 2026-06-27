import { BalbinoSignalCard } from "@/components/balbino-signal-card";
import { PerformanceSignalCard } from "@/components/performance-signal-card";
import type { BalbinoIntegrationStatus } from "@/integrations/balbino/types";
import type { PerformanceIntegrationStatus } from "@/integrations/performance/types";

interface SystemSignalsSectionProps {
  balbinoStatus: BalbinoIntegrationStatus;
  performanceStatus: PerformanceIntegrationStatus;
}

export function SystemSignalsSection({
  balbinoStatus,
  performanceStatus,
}: SystemSignalsSectionProps) {
  return (
    <section className="space-y-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        System Signals
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        <BalbinoSignalCard status={balbinoStatus} />
        <PerformanceSignalCard status={performanceStatus} />
      </div>
    </section>
  );
}
