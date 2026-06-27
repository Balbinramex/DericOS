export type IntegrationHealthStatus = "mock" | "connected" | "error";

export interface BalbinoIntegrationStatus {
  totalImoveis: number;
  totalItens: number;
  totalRecursos: number;
  recursosDisponiveis: number;
  reservasHoje: number;
  reservasFuturas: number;
  healthStatus: IntegrationHealthStatus;
  lastSyncAt: string;
}

export interface BalbinoReservaRow {
  data_inicio: string;
  data_fim: string;
  status: string | null;
}
