import type {
  IntegrationDataSource,
  IntegrationHealthStatus,
} from "@/integrations/balbino/types";

export interface PerformanceStatusPayload {
  sleepHours: number;
  sleepScore: number;
  hrv: number;
  restingHeartRate: number;
  stress: number;
  readiness: number;
  trainingRecommendation: string;
  lastSyncAt: string;
}

export interface PerformanceIntegrationStatus extends PerformanceStatusPayload {
  healthStatus: IntegrationHealthStatus;
  source: IntegrationDataSource;
}
