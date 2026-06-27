import type { Pillar, Priority, ProjectStatus, TaskStatus } from "./deric-os";

export interface ProjectGoal {
  title: string;
  description: string;
  deadline: string;
  progress: number;
}

export interface ProjectMilestone {
  name: string;
  description: string;
  progress: number;
}

export interface ProjectSprint {
  name: string;
  objective: string;
  startDate: string;
  endDate: string;
  status: string;
}

export interface ProductionPass {
  id: number;
  name: string;
  completed: boolean;
}

export interface NextProjectAction {
  title: string;
  reason: string;
  estimate: string;
  priority: Priority;
}

export interface ProjectTask {
  title: string;
  priority: Priority;
  status: TaskStatus;
}

export interface ProjectWorkspace {
  slug: string;
  name: string;
  pillar: Pillar;
  status: ProjectStatus;
  priority: Priority;
  currentSprint: string;
  goal: ProjectGoal;
  milestone: ProjectMilestone;
  sprint: ProjectSprint;
  nextAction: NextProjectAction;
  productionPasses: ProductionPass[];
  tasks: ProjectTask[];
  blockers: string;
  decisions: string[];
  notes: string;
}
