import { getBalbinoSupabaseClient } from "./client";
import { getBalbinoMockStatus } from "./mock";
import type { BalbinoIntegrationStatus, BalbinoReservaRow } from "./types";

function getTodayDateString(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toDateString(value: string): string {
  return value.slice(0, 10);
}

function isCancelled(status: string | null): boolean {
  return status?.toLowerCase() === "cancelada";
}

function isReservationToday(reservation: BalbinoReservaRow, today: string): boolean {
  if (isCancelled(reservation.status)) return false;
  const start = toDateString(reservation.data_inicio);
  const end = toDateString(reservation.data_fim);
  return start <= today && end >= today;
}

function isReservationFuture(reservation: BalbinoReservaRow, today: string): boolean {
  if (isCancelled(reservation.status)) return false;
  return toDateString(reservation.data_inicio) > today;
}

async function fetchTableCount(
  client: NonNullable<ReturnType<typeof getBalbinoSupabaseClient>>,
  table: string,
): Promise<number> {
  const { count, error } = await client
    .from(table)
    .select("*", { count: "exact", head: true });

  if (error) throw error;
  return count ?? 0;
}

async function fetchReservations(
  client: NonNullable<ReturnType<typeof getBalbinoSupabaseClient>>,
  table: string,
): Promise<BalbinoReservaRow[]> {
  const { data, error } = await client
    .from(table)
    .select("data_inicio, data_fim, status");

  if (error) throw error;
  return (data ?? []) as BalbinoReservaRow[];
}

function countReservations(
  reservations: BalbinoReservaRow[],
  today: string,
): { reservasHoje: number; reservasFuturas: number } {
  return reservations.reduce(
    (counts, reservation) => {
      if (isReservationToday(reservation, today)) {
        counts.reservasHoje += 1;
      }
      if (isReservationFuture(reservation, today)) {
        counts.reservasFuturas += 1;
      }
      return counts;
    },
    { reservasHoje: 0, reservasFuturas: 0 },
  );
}

export async function getBalbinoIntegrationStatus(): Promise<BalbinoIntegrationStatus> {
  const client = getBalbinoSupabaseClient();

  if (!client) {
    return getBalbinoMockStatus("mock", "mock");
  }

  try {
    const today = getTodayDateString();

    const [totalImoveis, totalItens, reservas, reservasItens] = await Promise.all([
      fetchTableCount(client, "imoveis"),
      fetchTableCount(client, "itens_compartilhados"),
      fetchReservations(client, "reservas"),
      fetchReservations(client, "reservas_itens"),
    ]);

    const allReservations = [...reservas, ...reservasItens];
    const { reservasHoje, reservasFuturas } = countReservations(
      allReservations,
      today,
    );

    const totalRecursos = totalImoveis + totalItens;
    const recursosDisponiveis = Math.max(0, totalRecursos - reservasHoje);

    return {
      totalImoveis,
      totalItens,
      totalRecursos,
      recursosDisponiveis,
      reservasHoje,
      reservasFuturas,
      healthStatus: "connected",
      source: "supabase",
      lastSyncAt: new Date().toISOString(),
    };
  } catch {
    return getBalbinoMockStatus("error", "fallback");
  }
}
