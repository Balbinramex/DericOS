"use client";

import { useEffect, useMemo, useState } from "react";
import { KpiGrid } from "@/components/kpi-card";
import { getTaskCounts, subscribeStorageUpdate } from "@/lib/local-state";
import { KPIs } from "@/lib/mock-data";
import type { KPI } from "@/types/deric-os";

export function DashboardKpis() {
  const [counts, setCounts] = useState({ doneCount: 0, activeCount: 0 });

  useEffect(() => {
    const refresh = () => setCounts(getTaskCounts());
    refresh();
    return subscribeStorageUpdate(refresh);
  }, []);

  const kpis: KPI[] = useMemo(
    () =>
      KPIs.map((kpi) => {
        if (kpi.label === "Concluídas hoje") {
          return { ...kpi, value: counts.doneCount };
        }
        if (kpi.label === "Tarefas hoje") {
          return { ...kpi, value: counts.activeCount };
        }
        return kpi;
      }),
    [counts],
  );

  return <KpiGrid kpis={kpis} />;
}
