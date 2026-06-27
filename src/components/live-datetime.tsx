"use client";

import { useEffect, useState } from "react";

function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

export function LiveDateTime() {
  const [formatted, setFormatted] = useState<string>("");

  useEffect(() => {
    const update = () => setFormatted(formatDateTime(new Date()));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="text-sm capitalize text-[var(--color-muted)]">{formatted}</p>
  );
}
