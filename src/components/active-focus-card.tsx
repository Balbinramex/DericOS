"use client";

import { useEffect, useState } from "react";
import {
  getExecutionRecommendation,
  getProjectFocusReason,
  getProjectStatusLabel,
  type ExecutionRecommendation,
  type ExecutionSignals,
} from "@/lib/execution-engine";
import { getAllTasks, subscribeStorageUpdate } from "@/lib/local-state";
import { PROJECTS } from "@/lib/mock-data";
import type { Priority } from "@/types/deric-os";

const priorityStyles: Record<Priority, string> = {
  S: "bg-[var(--color-accent)] text-white",
  A: "bg-stone-200 text-stone-800",
  B: "bg-stone-100 text-stone-600",
  C: "bg-stone-50 text-stone-500",
};

interface ActiveFocusCardProps {
  signals?: ExecutionSignals;
}

export function ActiveFocusCard({ signals }: ActiveFocusCardProps) {
  const [recommendation, setRecommendation] = useState<ExecutionRecommendation>(
    {
      recommendedTask: null,
      recommendedProject: null,
      score: 0,
      reasons: [],
    },
  );

  useEffect(() => {
    const refresh = () =>
      setRecommendation(
        getExecutionRecommendation(getAllTasks(), PROJECTS, signals),
      );
    refresh();
    return subscribeStorageUpdate(refresh);
  }, [signals]);

  const project = recommendation.recommendedProject;

  if (!project) {
    return (
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
          Active Focus
        </p>
        <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)]">
          Nenhum projeto em foco no momento.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Active Focus
      </p>

      <h3 className="mt-5 text-lg font-semibold text-[var(--color-foreground)]">
        {project.name}
      </h3>
      <p className="mt-2 text-sm text-[var(--color-muted)]">
        {project.currentSprint}
      </p>

      <div className="mt-6 space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-[var(--color-muted)]">Status</span>
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
            {getProjectStatusLabel(project.status)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--color-muted)]">Prioridade</span>
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-semibold ${priorityStyles[project.priority]}`}
          >
            {project.priority}
          </span>
        </div>
      </div>

      <p className="mt-6 border-t border-[var(--color-border)] pt-6 text-sm leading-relaxed text-[var(--color-muted)]">
        <span className="font-medium text-[var(--color-foreground)]">
          Motivo:{" "}
        </span>
        {getProjectFocusReason(project)}
      </p>
    </div>
  );
}
