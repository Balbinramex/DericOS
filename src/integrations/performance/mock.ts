import type {
  IntegrationDataSource,
  IntegrationHealthStatus,
} from "@/integrations/balbino/types";
import type { PerformanceIntegrationStatus } from "./types";

export function getPerformanceMockStatus(
  healthStatus: IntegrationHealthStatus = "mock",
  source: IntegrationDataSource = "mock",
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
    source,
    lastSyncAt: new Date().toISOString(),
  };
}
