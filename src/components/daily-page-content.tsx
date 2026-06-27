"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DailyCheckoutCard } from "@/components/daily-checkout-card";
import { DailyPlanCard } from "@/components/daily-plan-card";
import { DailyRecommendationCard } from "@/components/daily-recommendation-card";
import { DailySummaryCard } from "@/components/daily-summary-card";
import {
  getDailySummary,
  getExecutionRecommendation,
  getRankedOpenTasks,
  type DailySummary,
  type ExecutionRecommendation,
  type ExecutionSignals,
} from "@/lib/execution-engine";
import { getAllTasks, subscribeStorageUpdate } from "@/lib/local-state";
import { PROJECTS } from "@/lib/mock-data";
import type { Task } from "@/types/deric-os";

interface DailyPageContentProps {
  signals: ExecutionSignals;
}

export function DailyPageContent({ signals }: DailyPageContentProps) {
  const [summary, setSummary] = useState<DailySummary>({
    activeProjects: 0,
    openTasks: 0,
    completedTasks: 0,
    recommendationLabel: "",
  });
  const [recommendation, setRecommendation] = useState<ExecutionRecommendation>(
    {
      recommendedTask: null,
      recommendedProject: null,
      score: 0,
      reasons: [],
    },
  );
  const [planTasks, setPlanTasks] = useState<Task[]>([]);

  useEffect(() => {
    const refresh = () => {
      const tasks = getAllTasks();
      setSummary(getDailySummary(tasks, PROJECTS, signals));
      setRecommendation(getExecutionRecommendation(tasks, PROJECTS, signals));
      setPlanTasks(getRankedOpenTasks(tasks, 3, signals));
    };

    refresh();
    return subscribeStorageUpdate(refresh);
  }, [signals]);

  return (
    <div className="space-y-6">
      <DailySummaryCard summary={summary} />
      <div className="grid gap-6 lg:grid-cols-2">
        <DailyRecommendationCard recommendation={recommendation} />
        <DailyPlanCard tasks={planTasks} />
      </div>
      <DailyCheckoutCard />
      <Link
        href="/dashboard"
        className="inline-flex items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium tracking-wide text-white transition-opacity hover:opacity-90"
      >
        Abrir Dashboard
      </Link>
    </div>
  );
}
