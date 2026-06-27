"use client";

import { useEffect, useState } from "react";
import {
  mergeProjectTasksWithStored,
  subscribeStorageUpdate,
} from "@/lib/local-state";
import type { ProjectTask } from "@/types/project-workspace";
import type { Priority, TaskStatus } from "@/types/deric-os";

const priorityStyles: Record<Priority, string> = {
  S: "bg-[var(--color-accent)] text-white",
  A: "bg-stone-200 text-stone-800",
  B: "bg-stone-100 text-stone-600",
  C: "bg-stone-50 text-stone-500",
};

const statusStyles: Record<TaskStatus, string> = {
  Today: "text-blue-700 bg-blue-50",
  Doing: "text-amber-700 bg-amber-50",
  Waiting: "text-stone-600 bg-stone-100",
  Done: "text-emerald-700 bg-emerald-50",
};

interface ProjectTaskListProps {
  slug: string;
  projectName: string;
  defaultTasks: ProjectTask[];
}

export function ProjectTaskList({
  slug,
  projectName,
  defaultTasks,
}: ProjectTaskListProps) {
  const [tasks, setTasks] = useState(defaultTasks);

  useEffect(() => {
    const refresh = () =>
      setTasks(mergeProjectTasksWithStored(slug, projectName, defaultTasks));
    refresh();
    return subscribeStorageUpdate(refresh);
  }, [slug, projectName, defaultTasks]);

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Próximas tarefas
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-[var(--color-border)]">
        <div className="hidden grid-cols-[1fr_100px_100px] gap-4 border-b border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)] sm:grid">
          <span>Título</span>
          <span>Prioridade</span>
          <span>Status</span>
        </div>
        <ul className="divide-y divide-[var(--color-border)]">
          {tasks.map((task) => {
            const isDone = task.status === "Done";
            return (
              <li
                key={task.title}
                className={`px-4 py-3 ${isDone ? "bg-stone-50/60" : ""}`}
              >
                <div className="grid gap-2 sm:grid-cols-[1fr_100px_100px] sm:items-center sm:gap-4">
                  <p
                    className={`text-sm font-medium ${isDone ? "text-[var(--color-muted)] line-through" : "text-[var(--color-foreground)]"}`}
                  >
                    {task.title}
                  </p>
                  <div>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${priorityStyles[task.priority]}`}
                    >
                      {task.priority}
                    </span>
                  </div>
                  <div>
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${statusStyles[task.status]}`}
                    >
                      {task.status}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
