import { getBalbinoIntegrationStatus } from "@/integrations/balbino/adapter";
import { getPerformanceIntegrationStatus } from "@/integrations/performance/adapter";
import { PerformancePausedNotice } from "@/components/performance-paused-notice";
import { formatSyncTime } from "@/lib/format-sync";

export async function IntegrationDebugInfo() {
  const [balbinoStatus, performanceStatus] = await Promise.all([
    getBalbinoIntegrationStatus(),
    getPerformanceIntegrationStatus(),
  ]);

  return (
    <section className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="border-b border-[var(--color-border)] px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
          Debug Info
        </p>
      </div>

      <div className="grid gap-0 lg:grid-cols-2">
        <DebugBlock title="Balbino">
          <DebugRow label="healthStatus" value={balbinoStatus.healthStatus} />
          <DebugRow
            label="lastSyncAt"
            value={formatSyncTime(balbinoStatus.lastSyncAt)}
          />
          <DebugRow label="source" value={balbinoStatus.source} />
        </DebugBlock>

        <DebugBlock title="Performance">
          <PerformancePausedNotice />
          <DebugRow
            label="healthStatus"
            value={performanceStatus.healthStatus}
          />
          <DebugRow
            label="lastSyncAt"
            value={formatSyncTime(performanceStatus.lastSyncAt)}
          />
          <DebugRow label="source" value={performanceStatus.source} />
        </DebugBlock>
      </div>
    </section>
  );
}

function DebugBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-[var(--color-border)] px-5 py-4 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
      <p className="text-sm font-medium text-[var(--color-foreground)]">
        {title}
      </p>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function DebugRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-[var(--color-muted)]">{label}</span>
      <span className="font-mono text-xs text-[var(--color-foreground)]">
        {value}
      </span>
    </div>
  );
}
