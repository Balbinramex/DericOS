import { RealDataChecklist } from "@/components/real-data-checklist";
import { StatusLocalData } from "@/components/status-local-data";
import { getBalbinoIntegrationStatus } from "@/integrations/balbino/adapter";
import { getPerformanceIntegrationStatus } from "@/integrations/performance/adapter";
import { formatSyncTime } from "@/lib/format-sync";
import {
  getHealthBadgeClassName,
  getHealthBadgeLabel,
} from "@/lib/integration-health";
import {
  getIntegrationDataModeLabel,
  getPerformanceDataModeLabel,
  getRealDataChecklist,
} from "@/lib/integration-config";
import { APP_SETTINGS } from "@/lib/mock-data";
import { PerformancePausedNotice } from "@/components/performance-paused-notice";

export default async function StatusPage() {
  const [balbinoStatus, performanceStatus] = await Promise.all([
    getBalbinoIntegrationStatus(),
    getPerformanceIntegrationStatus(),
  ]);

  const checklist = getRealDataChecklist(balbinoStatus);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
          Status
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Visão operacional do Deric OS v0.1.
        </p>
      </div>

      <RealDataChecklist items={checklist} />

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <StatusRow label="Versão" value={APP_SETTINGS.version} />
        <StatusRow label="Modo" value={APP_SETTINGS.mode} />
        <StatusLocalData />
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <IntegrationStatusHeader
          title="Balbino OS"
          healthStatus={balbinoStatus.healthStatus}
        />
        <StatusRow
          label="Dados"
          value={getIntegrationDataModeLabel(balbinoStatus.source)}
        />
        <StatusRow label="Fonte" value={balbinoStatus.source} />
        <StatusRow
          label="Recursos disponíveis"
          value={String(balbinoStatus.recursosDisponiveis)}
        />
        <StatusRow
          label="Reservas hoje"
          value={String(balbinoStatus.reservasHoje)}
        />
        <StatusRow
          label="Reservas futuras"
          value={String(balbinoStatus.reservasFuturas)}
        />
        <StatusRow
          label="Último sync"
          value={formatSyncTime(balbinoStatus.lastSyncAt)}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <IntegrationStatusHeader
          title="Performance OS"
          healthStatus={performanceStatus.healthStatus}
        />
        <div className="border-b border-[var(--color-border)] px-5 py-4">
          <PerformancePausedNotice />
        </div>
        <StatusRow
          label="Dados"
          value={getPerformanceDataModeLabel(performanceStatus)}
        />
        <StatusRow label="Fonte" value={performanceStatus.source} />
        <StatusRow
          label="Readiness"
          value={String(performanceStatus.readiness)}
        />
        <StatusRow label="Sono" value={`${performanceStatus.sleepHours}h`} />
        <StatusRow label="HRV" value={String(performanceStatus.hrv)} />
        <StatusRow
          label="Treino"
          value={performanceStatus.trainingRecommendation}
        />
        <StatusRow
          label="Último sync"
          value={formatSyncTime(performanceStatus.lastSyncAt)}
        />
      </div>
    </div>
  );
}

function IntegrationStatusHeader({
  title,
  healthStatus,
}: {
  title: string;
  healthStatus: Parameters<typeof getHealthBadgeLabel>[0];
}) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
      <span className="text-sm font-medium text-[var(--color-foreground)]">
        {title}
      </span>
      <span
        className={`rounded-md px-2 py-0.5 text-xs font-medium ${getHealthBadgeClassName(healthStatus)}`}
      >
        {getHealthBadgeLabel(healthStatus)}
      </span>
    </div>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4 last:border-b-0">
      <span className="text-sm text-[var(--color-muted)]">{label}</span>
      <span className="max-w-[60%] text-right text-sm font-medium text-[var(--color-foreground)]">
        {value}
      </span>
    </div>
  );
}
