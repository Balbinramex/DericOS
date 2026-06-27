export type Pillar = "Money" | "Products" | "Content" | "Life" | "Global";

export type Priority = "S" | "A" | "B" | "C";

export type ProjectStatus = "Active" | "Parked" | "Slow Burn";

export type TaskStatus = "Today" | "Doing" | "Waiting" | "Done";

export interface Project {
  id: string;
  name: string;
  pillar: Pillar;
  status: ProjectStatus;
  currentSprint: string;
  priority: Priority;
}

export interface Task {
  id: string;
  title: string;
  project: string;
  priority: Priority;
  status: TaskStatus;
  source?: "mock" | "user";
  createdAt?: string;
}

export interface Goal {
  id: string;
  title: string;
  deadline: string;
  pillar: Pillar;
  progress: number;
}

export interface KPI {
  label: string;
  value: string | number;
  trend: string;
}

export interface NextAction {
  title: string;
  project: string;
  estimate: string;
  impact: string;
  href: string;
}

export interface ActiveFocus {
  name: string;
  sprint: string;
  status: string;
  priority: Priority;
  reason: string;
}

export interface SystemStatus {
  mode: string;
  syncMessage: string;
}

export interface AppSettings {
  systemName: string;
  version: string;
  mode: string;
  status: string;
}

export interface NavItem {
  href: string;
  label: string;
  icon:
    | "dashboard"
    | "daily"
    | "projects"
    | "tasks"
    | "goals"
    | "integrations"
    | "status"
    | "settings";
}
