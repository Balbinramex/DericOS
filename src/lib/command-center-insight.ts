import type {
  BalbinoIntegrationStatus,
  IntegrationHealthStatus,
} from "@/integrations/balbino/types";
import type { PerformanceIntegrationStatus } from "@/integrations/performance/types";
import { COO_AI_MESSAGE } from "@/lib/mock-data";

export function getIntegrationSyncMessage(
  healthStatus: IntegrationHealthStatus,
): string {
  switch (healthStatus) {
    case "mock":
      return "Usando dados mockados";
    case "error":
      return "Falha ao sincronizar — usando fallback";
    case "connected":
      return "Dados sincronizados";
    case "paused":
      return "Mock/paused";
  }
}

export function getCommandCenterInsight(
  balbinoStatus: BalbinoIntegrationStatus,
  performanceStatus: PerformanceIntegrationStatus,
): string {
  const messages: string[] = [COO_AI_MESSAGE];

  if (performanceStatus.readiness >= 80) {
    messages.push(
      "Seu corpo está em boa condição. Execute a missão principal com intensidade moderada.",
    );
  } else if (performanceStatus.readiness < 60) {
    messages.push(
      "Seu corpo está abaixo do ideal. Priorize execução leve e evite abrir novas frentes.",
    );
  }

  if (balbinoStatus.reservasHoje > 0) {
    messages.push(
      "Existe atividade hoje no Balbino OS. Verifique reservas antes de iniciar blocos longos.",
    );
  }

  return messages.join(" ");
}
