import { formatSyncTime } from "@/lib/format-sync";
import {
  getHealthBadgeClassName,
  getHealthBadgeLabel,
} from "@/lib/integration-health";
import type { IntegrationHealthStatus } from "@/integrations/balbino/types";

interface IntegrationCardProps {
  title: string;
  healthStatus: IntegrationHealthStatus;
  lastSyncAt: string;
  children: React.ReactNode;
}

export function IntegrationCard({
  title,
  healthStatus,
  lastSyncAt,
  children,
}: IntegrationCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <div className="flex items-start justify-between gap-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
          {title}
        </p>
        <span
          className={`rounded-md px-2 py-0.5 text-xs font-medium ${getHealthBadgeClassName(healthStatus)}`}
        >
          {getHealthBadgeLabel(healthStatus)}
        </span>
      </div>

      <div className="mt-4">{children}</div>

      <p className="mt-6 text-xs text-[var(--color-muted)]">
        Última sync: {formatSyncTime(lastSyncAt)}
      </p>

      <button
        type="button"
        className="mt-6 inline-flex items-center rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-background)]"
      >
        Ver detalhes
      </button>
    </section>
  );
}
