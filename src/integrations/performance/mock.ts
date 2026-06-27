import type { IntegrationHealthStatus } from "@/integrations/balbino/types";
import type { PerformanceIntegrationStatus } from "./types";

export function getPerformanceMockStatus(
  healthStatus: IntegrationHealthStatus = "mock",
): PerformanceIntegrationStatus {
  return {
    sleepHours: 6.4,
    sleepScore: 78,
    hrv: 84,
    restingHeartRate: 46,
    stress: 31,
    readiness: 82,
    trainingRecommendation: "Treino moderado recomendado",
    healthStatus,
    lastSyncAt: new Date().toISOString(),
  };
}
