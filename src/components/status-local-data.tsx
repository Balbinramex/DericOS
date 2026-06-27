"use client";

import { useEffect, useState } from "react";
import {
  countLocalTasks,
  countSavedPasses,
  subscribeStorageUpdate,
} from "@/lib/local-state";

export function StatusLocalData() {
  const [localTasks, setLocalTasks] = useState(0);
  const [savedPasses, setSavedPasses] = useState(0);

  useEffect(() => {
    const refresh = () => {
      setLocalTasks(countLocalTasks());
      setSavedPasses(countSavedPasses());
    };

    refresh();
    return subscribeStorageUpdate(refresh);
  }, []);

  return (
    <>
      <StatusRow label="Tarefas locais" value={String(localTasks)} />
      <StatusRow label="Passes salvos" value={String(savedPasses)} />
    </>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4 last:border-b-0">
      <span className="text-sm text-[var(--color-muted)]">{label}</span>
      <span className="text-sm font-medium tabular-nums text-[var(--color-foreground)]">
        {value}
      </span>
    </div>
  );
}
