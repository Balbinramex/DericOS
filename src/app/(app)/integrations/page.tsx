import { BalbinoStatusCard } from "@/components/balbino-status-card";
import { IntegrationDebugInfo } from "@/components/integration-debug-info";
import { PerformanceStatusCard } from "@/components/performance-status-card";

export default function IntegrationsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
          Integrations
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Camada de conexão com sistemas externos. Dados mockados por enquanto.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BalbinoStatusCard />
        <PerformanceStatusCard />
      </div>

      <IntegrationDebugInfo />
    </div>
  );
}
