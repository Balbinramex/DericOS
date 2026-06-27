import type {
  BalbinoIntegrationStatus,
  IntegrationDataSource,
  IntegrationHealthStatus,
} from "./types";

export function getBalbinoMockStatus(
  healthStatus: IntegrationHealthStatus = "mock",
  source: IntegrationDataSource = "mock",
): BalbinoIntegrationStatus {
  return {
    totalImoveis: 2,
    totalItens: 1,
    totalRecursos: 3,
    recursosDisponiveis: 2,
    reservasHoje: 0,
    reservasFuturas: 1,
    healthStatus,
    source,
    lastSyncAt: new Date().toISOString(),
  };
}
