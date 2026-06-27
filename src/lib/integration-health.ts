import type { IntegrationHealthStatus } from "@/integrations/balbino/types";

const HEALTH_LABELS: Record<IntegrationHealthStatus, string> = {
  mock: "Mock",
  connected: "Connected",
  error: "Error",
  paused: "Paused",
};

const HEALTH_STYLES: Record<IntegrationHealthStatus, string> = {
  mock: "bg-amber-50 text-amber-700",
  connected: "bg-emerald-50 text-emerald-700",
  error: "bg-red-50 text-red-700",
  paused: "bg-stone-100 text-stone-600",
};

export function getHealthBadgeLabel(status: IntegrationHealthStatus): string {
  return HEALTH_LABELS[status];
}

export function getHealthBadgeClassName(
  status: IntegrationHealthStatus,
): string {
  return HEALTH_STYLES[status];
}
