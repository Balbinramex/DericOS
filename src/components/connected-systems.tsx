import Link from "next/link";
import { getBalbinoIntegrationStatus } from "@/integrations/balbino/adapter";
import { getPerformanceIntegrationStatus } from "@/integrations/performance/adapter";
import {
  getHealthBadgeClassName,
  getHealthBadgeLabel,
} from "@/lib/integration-health";
import type { IntegrationHealthStatus } from "@/integrations/balbino/types";

function getStatusDotClassName(status: IntegrationHealthStatus): string {
  switch (status) {
    case "connected":
      return "bg-emerald-500";
    case "error":
      return "bg-red-500";
    case "mock":
      return "bg-amber-500";
    case "paused":
      return "bg-stone-400";
  }
}

export async function ConnectedSystems() {
  const balbino = await getBalbinoIntegrationStatus();
  const performance = await getPerformanceIntegrationStatus();

  const systems = [
    { name: "Balbino OS", healthStatus: balbino.healthStatus },
    { name: "Performance OS", healthStatus: performance.healthStatus },
  ];

  return (
    <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-foreground)]">
          Connected Systems
        </p>
        <Link
          href="/integrations"
          className="text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-foreground)]"
        >
          Ver integrações
        </Link>
      </div>
      <ul className="mt-4 space-y-2">
        {systems.map((system) => (
          <li
            key={system.name}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span className="text-[var(--color-foreground)]">{system.name}</span>
            <span className="flex items-center gap-2 text-[var(--color-muted)]">
              <span
                className={`h-2 w-2 rounded-full ${getStatusDotClassName(system.healthStatus)}`}
              />
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-medium ${getHealthBadgeClassName(system.healthStatus)}`}
              >
                {getHealthBadgeLabel(system.healthStatus)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
