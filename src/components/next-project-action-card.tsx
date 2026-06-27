"use client";

import { useCallback } from "react";
import { getTaskKey, updateTaskStatus } from "@/lib/local-state";
import type { NextProjectAction } from "@/types/project-workspace";

interface NextProjectActionCardProps {
  slug: string;
  projectName: string;
  action: NextProjectAction;
}

export function NextProjectActionCard({
  slug,
  projectName,
  action,
}: NextProjectActionCardProps) {
  const priorityStyles = {
    S: "bg-[var(--color-accent)] text-white",
    A: "bg-stone-200 text-stone-800",
    B: "bg-stone-100 text-stone-600",
    C: "bg-stone-50 text-stone-500",
  } as const;

  const handleStart = useCallback(() => {
    const taskKey = getTaskKey(slug, action.title, projectName);
    updateTaskStatus(taskKey, "Doing");
  }, [slug, projectName, action.title]);

  return (
    <section className="rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Next Project Action
      </p>
      <h2 className="mt-4 text-xl font-semibold leading-relaxed text-[var(--color-foreground)] lg:text-2xl">
        {action.title}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
        <span className="font-medium text-[var(--color-foreground)]">
          Motivo:{" "}
        </span>
        {action.reason}
      </p>

      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <div>
          <span className="text-[var(--color-muted)]">Estimativa: </span>
          <span className="font-medium text-[var(--color-foreground)]">
            {action.estimate}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[var(--color-muted)]">Prioridade: </span>
          <span
            className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${priorityStyles[action.priority]}`}
          >
            {action.priority}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleStart}
        className="mt-8 inline-flex items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium tracking-wide text-white transition-opacity hover:opacity-90"
      >
        Começar tarefa
      </button>
    </section>
  );
}
