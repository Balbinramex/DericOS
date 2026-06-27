"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ExecutionReasons } from "@/components/execution-reasons";
import {
  getExecutionRecommendation,
  type ExecutionRecommendation,
  type ExecutionSignals,
} from "@/lib/execution-engine";
import { getAllTasks, subscribeStorageUpdate } from "@/lib/local-state";
import { NEXT_ACTION, PROJECTS } from "@/lib/mock-data";

const EMPTY_MESSAGE =
  "Nenhuma ação pendente. Revise seus objetivos ou crie uma nova tarefa.";

interface NextActionCardProps {
  signals?: ExecutionSignals;
}

export function NextActionCard({ signals }: NextActionCardProps) {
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

  const hasRecommendation = recommendation.recommendedTask !== null;

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Next Action
      </p>
      <p className="mt-5 text-lg font-semibold leading-relaxed text-[var(--color-foreground)]">
        {hasRecommendation
          ? recommendation.recommendedTask!.title
          : EMPTY_MESSAGE}
      </p>

      {hasRecommendation && (
        <>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div>
              <span className="text-[var(--color-muted)]">Projeto: </span>
              <span className="font-medium text-[var(--color-foreground)]">
                {recommendation.recommendedTask!.project}
              </span>
            </div>
            <div>
              <span className="text-[var(--color-muted)]">Estimativa: </span>
              <span className="font-medium text-[var(--color-foreground)]">
                {NEXT_ACTION.estimate}
              </span>
            </div>
            <div>
              <span className="text-[var(--color-muted)]">Impacto: </span>
              <span className="tracking-wider text-[var(--color-foreground)]">
                {NEXT_ACTION.impact}
              </span>
            </div>
          </div>

          <ExecutionReasons
            score={recommendation.score}
            reasons={recommendation.reasons}
          />

          <Link
            href={NEXT_ACTION.href}
            className="mt-8 inline-flex items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Começar agora
          </Link>
        </>
      )}
    </div>
  );
}
