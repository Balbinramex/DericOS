"use client";

import { useState } from "react";
import { createTask, validateCreateTaskInput } from "@/lib/local-state";
import { TASK_PROJECTS } from "@/lib/mock-data";
import type { Priority, TaskStatus } from "@/types/deric-os";

const PRIORITIES: Priority[] = ["S", "A", "B", "C"];
const STATUSES: TaskStatus[] = ["Today", "Doing", "Waiting"];

const inputClassName =
  "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm text-[var(--color-foreground)] outline-none focus:border-[var(--color-accent)]";

export function QuickCapture() {
  const [title, setTitle] = useState("");
  const [project, setProject] = useState("");
  const [priority, setPriority] = useState<Priority | "">("");
  const [status, setStatus] = useState<TaskStatus | "">("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const validationError = validateCreateTaskInput({
      title,
      project,
      priority: priority as Priority,
      status: status as TaskStatus,
    });

    if (validationError) {
      setError(validationError);
      return;
    }

    const created = createTask({
      title,
      project,
      priority: priority as Priority,
      status: status as TaskStatus,
    });

    if (!created) {
      setError("Não foi possível criar a tarefa.");
      return;
    }

    setTitle("");
    setProject("");
    setPriority("");
    setStatus("");
    setError(null);
  };

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Quick Capture
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="quick-capture-title"
            className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]"
          >
            Título
          </label>
          <input
            id="quick-capture-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={`mt-1.5 ${inputClassName}`}
            placeholder="Descreva a tarefa"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="quick-capture-project"
              className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]"
            >
              Projeto
            </label>
            <select
              id="quick-capture-project"
              value={project}
              onChange={(event) => setProject(event.target.value)}
              className={`mt-1.5 ${inputClassName}`}
            >
              <option value="">Selecionar</option>
              {TASK_PROJECTS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-capture-priority"
              className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]"
            >
              Prioridade
            </label>
            <select
              id="quick-capture-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value as Priority)}
              className={`mt-1.5 ${inputClassName}`}
            >
              <option value="">Selecionar</option>
              {PRIORITIES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-capture-status"
              className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]"
            >
              Status
            </label>
            <select
              id="quick-capture-status"
              value={status}
              onChange={(event) => setStatus(event.target.value as TaskStatus)}
              className={`mt-1.5 ${inputClassName}`}
            >
              <option value="">Selecionar</option>
              {STATUSES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <button
          type="submit"
          className="inline-flex items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium tracking-wide text-white transition-opacity hover:opacity-90"
        >
          Adicionar tarefa
        </button>
      </form>
    </section>
  );
}
