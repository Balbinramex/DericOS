const TRIP_DATE = new Date(2026, 10, 15); // 15/11/2026

export function getTodayFormatted(): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export function getDaysUntilTrip(): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(TRIP_DATE);
  target.setHours(0, 0, 0, 0);
  const diff = target.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}
