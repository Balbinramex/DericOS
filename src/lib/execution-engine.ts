import type { BalbinoIntegrationStatus } from "@/integrations/balbino/types";
import type { PerformanceIntegrationStatus } from "@/integrations/performance/types";
import type { Priority, Project, Task, TaskStatus } from "@/types/deric-os";

export interface ExecutionSignals {
  balbino?: BalbinoIntegrationStatus;
  performance?: PerformanceIntegrationStatus;
}

const PRIORITY_SCORE: Record<Priority, number> = {
  S: 50,
  A: 35,
  B: 20,
  C: 10,
};

const STATUS_SCORE: Record<TaskStatus, number> = {
  Doing: 20,
  Today: 15,
  Waiting: -20,
  Done: -100,
};

const PROJECT_BOOST: Record<string, number> = {
  "Clientes Internacionais": 30,
  "Balbino OS": 15,
  Conteúdo: 10,
  "Deric Performance OS": 5,
  Livro: 3,
};

const PRIORITY_ORDER: Record<Priority, number> = {
  S: 0,
  A: 1,
  B: 2,
  C: 3,
};

export interface ExecutionRecommendation {
  recommendedTask: Task | null;
  recommendedProject: Project | null;
  score: number;
  reasons: string[];
}

interface ScoredTask {
  task: Task;
  index: number;
  score: number;
  reasons: string[];
}

function buildTaskReasons(task: Task): string[] {
  const reasons: string[] = [`Prioridade ${task.priority}`];

  if (task.project === "Clientes Internacionais") {
    reasons.push("Projeto Money tem impacto financeiro imediato");
  } else if (PROJECT_BOOST[task.project]) {
    reasons.push(`Projeto ${task.project} tem boost estratégico`);
  }

  if (task.source === "user") {
    reasons.push("Criada por você");
  }

  if (task.status === "Today") {
    reasons.push("Status Today");
  } else if (task.status === "Doing") {
    reasons.push("Status Doing");
  } else if (task.status === "Waiting") {
    reasons.push("Status Waiting");
  }

  return reasons;
}

const BALBINO_PROJECT = "Balbino OS";

function applySignalAdjustments(
  task: Task,
  score: number,
  reasons: string[],
  signals?: ExecutionSignals,
): { score: number; reasons: string[] } {
  if (!signals) {
    return { score, reasons };
  }

  let adjustedScore = score;
  const adjustedReasons = [...reasons];

  const performance = signals.performance;
  if (performance) {
    if (performance.readiness >= 80) {
      if (task.priority === "S" || task.priority === "A") {
        adjustedScore += 10;
        adjustedReasons.push("Readiness alto favorece tarefa de alto impacto");
      }
    } else if (performance.readiness < 60) {
      if (task.priority === "S") {
        adjustedScore -= 15;
        adjustedReasons.push("Readiness baixo favorece execução leve");
      }
      if (task.priority === "B" || task.priority === "C") {
        adjustedScore += 10;
        adjustedReasons.push("Readiness baixo favorece execução leve");
      }
    }

    if (performance.sleepHours < 6 && task.priority === "S") {
      adjustedScore -= 10;
      adjustedReasons.push("Sono baixo reduz prioridade de tarefa intensa");
    }

    if (
      performance.stress > 60 &&
      (task.priority === "S" || task.priority === "A")
    ) {
      adjustedScore -= 10;
      adjustedReasons.push("Stress alto reduz prioridade de tarefa crítica");
    }
  }

  const balbino = signals.balbino;
  if (balbino && task.project === BALBINO_PROJECT) {
    if (balbino.reservasHoje > 0) {
      adjustedScore += 15;
      adjustedReasons.push("Balbino possui reservas hoje");
    }
    if (balbino.healthStatus === "error") {
      adjustedScore += 10;
      adjustedReasons.push(
        "Balbino precisa de atenção por falha de sincronização",
      );
    }
    if (balbino.recursosDisponiveis === 0) {
      adjustedScore += 10;
      adjustedReasons.push("Nenhum recurso disponível no Balbino");
    }
  }

  return { score: adjustedScore, reasons: adjustedReasons };
}

function scoreTask(
  task: Task,
  index: number,
  signals?: ExecutionSignals,
): ScoredTask {
  const priorityScore = PRIORITY_SCORE[task.priority];
  const statusScore = STATUS_SCORE[task.status];
  const projectScore = PROJECT_BOOST[task.project] ?? 0;
  const sourceScore = task.source === "user" ? 10 : 0;
  const baseScore = priorityScore + statusScore + projectScore + sourceScore;
  const { score, reasons } = applySignalAdjustments(
    task,
    baseScore,
    buildTaskReasons(task),
    signals,
  );

  return {
    task,
    index,
    score,
    reasons,
  };
}

function compareScoredTasks(a: ScoredTask, b: ScoredTask): number {
  if (b.score !== a.score) return b.score - a.score;

  const aUser = a.task.source === "user" ? 0 : 1;
  const bUser = b.task.source === "user" ? 0 : 1;
  if (aUser !== bUser) return aUser - bUser;

  const priorityDiff =
    PRIORITY_ORDER[a.task.priority] - PRIORITY_ORDER[b.task.priority];
  if (priorityDiff !== 0) return priorityDiff;

  return a.index - b.index;
}

export function getExecutionRecommendation(
  tasks: Task[],
  projects: Project[],
  signals?: ExecutionSignals,
): ExecutionRecommendation {
  const openTasks = tasks.filter((task) => task.status !== "Done");

  if (openTasks.length === 0) {
    return {
      recommendedTask: null,
      recommendedProject: null,
      score: 0,
      reasons: [],
    };
  }

  const scoredTasks = openTasks.map((task) =>
    scoreTask(task, tasks.indexOf(task), signals),
  );
  scoredTasks.sort(compareScoredTasks);

  const best = scoredTasks[0];
  const recommendedProject =
    projects.find((project) => project.name === best.task.project) ?? null;

  return {
    recommendedTask: best.task,
    recommendedProject,
    score: best.score,
    reasons: best.reasons,
  };
}

export function getRankedOpenTasks(
  tasks: Task[],
  limit = 3,
  signals?: ExecutionSignals,
): Task[] {
  const openTasks = tasks.filter((task) => task.status !== "Done");
  const scoredTasks = openTasks.map((task) =>
    scoreTask(task, tasks.indexOf(task), signals),
  );
  scoredTasks.sort(compareScoredTasks);
  return scoredTasks.slice(0, limit).map((item) => item.task);
}

export interface DailySummary {
  activeProjects: number;
  openTasks: number;
  completedTasks: number;
  recommendationLabel: string;
}

export function getDailySummary(
  tasks: Task[],
  projects: Project[],
  signals?: ExecutionSignals,
): DailySummary {
  const recommendation = getExecutionRecommendation(tasks, projects, signals);

  return {
    activeProjects: projects.filter((project) => project.status === "Active")
      .length,
    openTasks: tasks.filter((task) => task.status !== "Done").length,
    completedTasks: tasks.filter((task) => task.status === "Done").length,
    recommendationLabel:
      recommendation.recommendedTask?.title ??
      "Nenhuma ação pendente",
  };
}

export function getProjectFocusReason(project: Project | null): string {
  if (!project) return "Nenhum projeto recomendado no momento.";

  if (project.name === "Clientes Internacionais") {
    return "Este projeto acelera todos os demais.";
  }

  if (project.pillar === "Money") {
    return "Impacto financeiro imediato.";
  }

  if (project.pillar === "Products") {
    return "Produto com maior tração operacional.";
  }

  return "Projeto recomendado pelo motor de execução.";
}

export function getProjectStatusLabel(
  status: Project["status"],
): string {
  switch (status) {
    case "Active":
      return "Em andamento";
    case "Parked":
      return "Pausado";
    case "Slow Burn":
      return "Slow burn";
  }
}
