import { getPerformanceMockStatus } from "./mock";
import type { PerformanceIntegrationStatus } from "./types";

export async function getPerformanceIntegrationStatus(): Promise<PerformanceIntegrationStatus> {
  return getPerformanceMockStatus("paused", "mock");
}
