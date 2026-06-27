"use client";

import { useCallback, useEffect, useState } from "react";
import {
  deleteUserTask,
  getAllTasks,
  subscribeStorageUpdate,
  updateTaskStatus,
} from "@/lib/local-state";
import type { Task, TaskStatus } from "@/types/deric-os";

const priorityStyles: Record<Task["priority"], string> = {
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

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const refresh = () => setTasks(getAllTasks());
    refresh();
    return subscribeStorageUpdate(refresh);
  }, []);

  const handleStatusChange = useCallback((taskId: string, status: TaskStatus) => {
    updateTaskStatus(taskId, status);
  }, []);

  const handleDelete = useCallback((taskId: string) => {
    deleteUserTask(taskId);
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="hidden grid-cols-[1fr_140px_80px_100px_140px] gap-4 border-b border-[var(--color-border)] px-5 py-3 text-xs font-medium uppercase tracking-wider text-[var(--color-muted)] md:grid">
        <span>Tarefa</span>
        <span>Projeto</span>
        <span>Prioridade</span>
        <span>Status</span>
        <span>Ações</span>
      </div>
      <ul className="divide-y divide-[var(--color-border)]">
        {tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}

function TaskRow({
  task,
  onStatusChange,
  onDelete,
}: {
  task: Task;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}) {
  const isDone = task.status === "Done";
  const isUserTask = task.source === "user";

  return (
    <li
      className={`px-5 py-4 transition-opacity ${isDone ? "bg-stone-50/60" : ""}`}
    >
      <div className="grid gap-3 md:grid-cols-[1fr_140px_80px_100px_140px] md:items-center md:gap-4">
        <div>
          <p
            className={`text-sm font-medium ${isDone ? "text-[var(--color-muted)] line-through" : "text-[var(--color-foreground)]"}`}
          >
            {task.title}
          </p>
          {isUserTask && (
            <span className="mt-1 inline-flex text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
              Criada por você
            </span>
          )}
        </div>
        <p className="text-sm text-[var(--color-muted)] md:text-[var(--color-foreground)]">
          <span className="mr-2 text-xs uppercase tracking-wider text-[var(--color-muted)] md:hidden">
            Projeto
          </span>
          {task.project}
        </p>
        <div>
          <span className="mr-2 text-xs uppercase tracking-wider text-[var(--color-muted)] md:hidden">
            Prioridade
          </span>
          <span
            className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${priorityStyles[task.priority]}`}
          >
            {task.priority}
          </span>
        </div>
        <div>
          <span className="mr-2 text-xs uppercase tracking-wider text-[var(--color-muted)] md:hidden">
            Status
          </span>
          <span
            className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${statusStyles[task.status]}`}
          >
            {task.status}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isDone ? (
            <button
              type="button"
              onClick={() => onStatusChange(task.id, "Done")}
              className="rounded-md border border-[var(--color-border)] px-2.5 py-1 text-xs font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-background)]"
            >
              Done
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onStatusChange(task.id, "Today")}
              className="rounded-md border border-[var(--color-border)] px-2.5 py-1 text-xs font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-background)]"
            >
              Today
            </button>
          )}
          {isUserTask && (
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 transition-colors hover:bg-red-50"
            >
              Excluir
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

interface TodayTaskListProps {
  tasks: string[];
}

export function TodayTaskList({ tasks }: TodayTaskListProps) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <h3 className="text-xs font-medium uppercase tracking-widest text-[var(--color-muted)]">
        Tarefas de hoje
      </h3>
      <ul className="mt-4 space-y-3">
        {tasks.map((title) => (
          <li key={title} className="flex items-start gap-3">
            <span className="mt-2 h-4 w-4 shrink-0 rounded border border-[var(--color-border)]" />
            <span className="text-sm leading-relaxed text-[var(--color-foreground)]">
              {title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
