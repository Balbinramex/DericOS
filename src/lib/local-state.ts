import { TASKS } from "@/lib/mock-data";
import type { ProductionPass } from "@/types/project-workspace";
import type { Priority, Task, TaskStatus } from "@/types/deric-os";

const TASKS_STORAGE_KEY = "deric-os:tasks";
const USER_TASKS_STORAGE_KEY = "deric-os:user-tasks";
const PASSES_STORAGE_KEY = "deric-os:project-passes";
const STORAGE_EVENT = "deric-os:storage-updated";

export type StoredTasks = Record<string, TaskStatus>;
export type StoredProjectPasses = Record<string, Record<number, boolean>>;

export interface CreateTaskInput {
  title: string;
  project: string;
  priority: Priority;
  status: TaskStatus;
}

const PRIORITY_ORDER: Record<Priority, number> = {
  S: 0,
  A: 1,
  B: 2,
  C: 3,
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function notifyStorageUpdate(): void {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

export function subscribeStorageUpdate(callback: () => void): () => void {
  if (!isBrowser()) return () => undefined;
  window.addEventListener(STORAGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORAGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getStoredTasks(): StoredTasks {
  return readJson<StoredTasks>(TASKS_STORAGE_KEY, {});
}

export function setStoredTasks(tasks: StoredTasks): void {
  writeJson(TASKS_STORAGE_KEY, tasks);
  notifyStorageUpdate();
}

function getUserTasks(): Task[] {
  return readJson<Task[]>(USER_TASKS_STORAGE_KEY, []);
}

function setUserTasks(tasks: Task[]): void {
  writeJson(USER_TASKS_STORAGE_KEY, tasks);
  notifyStorageUpdate();
}

export function validateCreateTaskInput(input: CreateTaskInput): string | null {
  if (!input.title.trim()) return "Título é obrigatório.";
  if (!input.project.trim()) return "Projeto é obrigatório.";
  if (!input.priority) return "Prioridade é obrigatória.";
  if (!input.status) return "Status é obrigatório.";
  return null;
}

function generateTaskId(): string {
  return `user-task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createTask(input: CreateTaskInput): Task | null {
  const error = validateCreateTaskInput(input);
  if (error) return null;

  const task: Task = {
    id: generateTaskId(),
    title: input.title.trim(),
    project: input.project,
    priority: input.priority,
    status: input.status,
    source: "user",
    createdAt: new Date().toISOString(),
  };

  const userTasks = getUserTasks();
  userTasks.unshift(task);
  setUserTasks(userTasks);
  return task;
}

export function deleteUserTask(taskId: string): boolean {
  const userTasks = getUserTasks();
  const task = userTasks.find((item) => item.id === taskId);
  if (!task || task.source !== "user") return false;

  setUserTasks(userTasks.filter((item) => item.id !== taskId));

  const stored = getStoredTasks();
  if (stored[taskId]) {
    delete stored[taskId];
    setStoredTasks(stored);
  }

  return true;
}

export function updateTaskStatus(taskKey: string, status: TaskStatus): void {
  const userTasks = getUserTasks();
  const userIndex = userTasks.findIndex((task) => task.id === taskKey);

  if (userIndex >= 0) {
    userTasks[userIndex] = { ...userTasks[userIndex], status };
    setUserTasks(userTasks);
    return;
  }

  const stored = getStoredTasks();
  stored[taskKey] = status;
  setStoredTasks(stored);
}

export function getStoredProjectPasses(): StoredProjectPasses {
  return readJson<StoredProjectPasses>(PASSES_STORAGE_KEY, {});
}

export function setStoredProjectPasses(passes: StoredProjectPasses): void {
  writeJson(PASSES_STORAGE_KEY, passes);
  notifyStorageUpdate();
}

export function toggleProjectPass(
  slug: string,
  passId: number,
  currentCompleted: boolean,
): void {
  setProjectPassCompleted(slug, passId, !currentCompleted);
}

export function getTaskKey(
  slug: string,
  title: string,
  projectName: string,
): string {
  const globalTask = TASKS.find(
    (task) => task.title === title && task.project === projectName,
  );
  if (globalTask) return globalTask.id;

  const userTask = getUserTasks().find(
    (task) => task.title === title && task.project === projectName,
  );
  if (userTask) return userTask.id;

  return `project:${slug}:${title}`;
}

export function mergeTasksWithStored(baseTasks: Task[] = TASKS): Task[] {
  const stored = getStoredTasks();
  return baseTasks.map((task) => ({
    ...task,
    source: "mock" as const,
    status: stored[task.id] ?? task.status,
  }));
}

export function getAllTasks(): Task[] {
  const mockTasks = mergeTasksWithStored(TASKS);
  const userTasks = getUserTasks().map((task) => ({
    ...task,
    source: "user" as const,
  }));

  return [...userTasks, ...mockTasks];
}

export function mergeProjectTasksWithStored(
  slug: string,
  projectName: string,
  tasks: { title: string; priority: Task["priority"]; status: TaskStatus }[],
): { title: string; priority: Task["priority"]; status: TaskStatus }[] {
  const stored = getStoredTasks();
  const userTasks = getUserTasks();

  return tasks.map((task) => {
    const key = getTaskKey(slug, task.title, projectName);
    const userTask = userTasks.find((item) => item.id === key);

    return {
      ...task,
      status: stored[key] ?? userTask?.status ?? task.status,
    };
  });
}

export function mergePassesWithStored(
  slug: string,
  defaultPasses: ProductionPass[],
): ProductionPass[] {
  const stored = getStoredProjectPasses()[slug] ?? {};
  return defaultPasses.map((pass) => ({
    ...pass,
    completed: stored[pass.id] ?? pass.completed,
  }));
}

export function getTaskCounts(tasks: Task[] = getAllTasks()) {
  const doneCount = tasks.filter((task) => task.status === "Done").length;
  const activeCount = tasks.filter(
    (task) => task.status === "Today" || task.status === "Doing",
  ).length;

  return { doneCount, activeCount };
}

function sortTasksForNextAction(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    const aUserS = a.source === "user" && a.priority === "S" ? 0 : 1;
    const bUserS = b.source === "user" && b.priority === "S" ? 0 : 1;
    if (aUserS !== bUserS) return aUserS - bUserS;

    const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (priorityDiff !== 0) return priorityDiff;

    if (a.source === "user" && b.source === "user") {
      return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
    }

    return 0;
  });
}

export function getFirstNonDoneTask(
  tasks: Task[] = getAllTasks(),
): Task | undefined {
  const activeTasks = tasks.filter((task) => task.status !== "Done");
  return sortTasksForNextAction(activeTasks)[0];
}

export function setProjectPassCompleted(
  slug: string,
  passId: number,
  completed: boolean,
): void {
  const stored = getStoredProjectPasses();
  const projectPasses = stored[slug] ?? {};
  projectPasses[passId] = completed;
  stored[slug] = projectPasses;
  setStoredProjectPasses(stored);
}

export function countLocalTasks(): number {
  const userTasks = getUserTasks().length;
  const storedOverrides = Object.keys(getStoredTasks()).length;
  return userTasks + storedOverrides;
}

export function countSavedPasses(): number {
  const stored = getStoredProjectPasses();
  return Object.values(stored).reduce(
    (total, projectPasses) => total + Object.keys(projectPasses).length,
    0,
  );
}

export function resetLocalData(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(TASKS_STORAGE_KEY);
  localStorage.removeItem(USER_TASKS_STORAGE_KEY);
  localStorage.removeItem(PASSES_STORAGE_KEY);
  notifyStorageUpdate();
}
