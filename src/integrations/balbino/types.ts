export type IntegrationHealthStatus = "mock" | "connected" | "error" | "paused";

export type IntegrationDataSource = "mock" | "supabase" | "json" | "fallback";

export interface BalbinoIntegrationStatus {
  totalImoveis: number;
  totalItens: number;
  totalRecursos: number;
  recursosDisponiveis: number;
  reservasHoje: number;
  reservasFuturas: number;
  healthStatus: IntegrationHealthStatus;
  source: IntegrationDataSource;
  lastSyncAt: string;
}

export interface BalbinoReservaRow {
  data_inicio: string;
  data_fim: string;
  status: string | null;
}
