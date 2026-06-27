import { readFile } from "fs/promises";
import { getPerformanceMockStatus } from "./mock";
import type {
  PerformanceIntegrationStatus,
  PerformanceStatusPayload,
} from "./types";

function isPerformanceStatusPayload(
  data: unknown,
): data is PerformanceStatusPayload {
  if (!data || typeof data !== "object") return false;

  const payload = data as Record<string, unknown>;

  return (
    typeof payload.sleepHours === "number" &&
    typeof payload.sleepScore === "number" &&
    typeof payload.hrv === "number" &&
    typeof payload.restingHeartRate === "number" &&
    typeof payload.stress === "number" &&
    typeof payload.readiness === "number" &&
    typeof payload.trainingRecommendation === "string" &&
    typeof payload.lastSyncAt === "string"
  );
}

async function readPerformanceStatusFromFile(
  filePath: string,
): Promise<PerformanceIntegrationStatus> {
  const raw = await readFile(filePath, "utf-8");
  const parsed: unknown = JSON.parse(raw);

  if (!isPerformanceStatusPayload(parsed)) {
    throw new Error("Invalid performance status payload");
  }

  return {
    ...parsed,
    healthStatus: "connected",
  };
}

export async function getPerformanceIntegrationStatus(): Promise<PerformanceIntegrationStatus> {
  const filePath = process.env.DERIC_PERFORMANCE_STATUS_PATH;

  if (!filePath) {
    return getPerformanceMockStatus("mock");
  }

  try {
    return await readPerformanceStatusFromFile(filePath);
  } catch {
    return getPerformanceMockStatus("error");
  }
}
