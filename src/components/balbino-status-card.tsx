import { IntegrationCard } from "@/components/integration-card";
import { getBalbinoIntegrationStatus } from "@/integrations/balbino/adapter";

export async function BalbinoStatusCard() {
  const status = await getBalbinoIntegrationStatus();

  const metrics = [
    { label: "Imóveis", value: status.totalImoveis },
    { label: "Itens", value: status.totalItens },
    { label: "Recursos", value: status.totalRecursos },
    { label: "Disponíveis", value: status.recursosDisponiveis },
    { label: "Reservas hoje", value: status.reservasHoje },
    { label: "Reservas futuras", value: status.reservasFuturas },
  ];

  return (
    <IntegrationCard
      title="Balbino OS"
      healthStatus={status.healthStatus}
      lastSyncAt={status.lastSyncAt}
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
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
    </IntegrationCard>
  );
}
