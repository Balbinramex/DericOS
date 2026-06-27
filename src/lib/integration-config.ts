import type {
  BalbinoIntegrationStatus,
  IntegrationDataSource,
} from "@/integrations/balbino/types";
import type { PerformanceIntegrationStatus } from "@/integrations/performance/types";

export interface RealDataChecklistItem {
  label: string;
  checked: boolean;
}

export function isBalbinoEnvConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_BALBINO_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_BALBINO_SUPABASE_ANON_KEY,
  );
}

export const PERFORMANCE_INTEGRATION_PAUSED_MESSAGE =
  "Paused — origem multiusuário. Requer filtro de usuário antes de conectar.";

export function isPerformanceSingleUserSecure(): boolean {
  return false;
}

export function isRealDataSource(source: IntegrationDataSource): boolean {
  return source === "supabase" || source === "json";
}

export function getIntegrationDataModeLabel(
  source: IntegrationDataSource,
): string {
  switch (source) {
    case "supabase":
    case "json":
      return "Real";
    case "mock":
      return "Mock";
    case "fallback":
      return "Fallback (mock)";
  }
}

export function getPerformanceDataModeLabel(
  performanceStatus: PerformanceIntegrationStatus,
): string {
  if (performanceStatus.healthStatus === "paused") {
    return "Mock/paused";
  }

  return getIntegrationDataModeLabel(performanceStatus.source);
}

export function getRealDataChecklist(
  balbinoStatus: BalbinoIntegrationStatus,
): RealDataChecklistItem[] {
  return [
    {
      label: "Balbino env configurado",
      checked: isBalbinoEnvConfigured(),
    },
    {
      label: "Balbino conectado",
      checked: balbinoStatus.source === "supabase",
    },
    {
      label: "Performance OS seguro para usuário único",
      checked: isPerformanceSingleUserSecure(),
    },
    {
      label: "Dashboard recebendo sinais",
      checked: true,
    },
    {
      label: "Daily recebendo sinais",
      checked: true,
    },
  ];
}
