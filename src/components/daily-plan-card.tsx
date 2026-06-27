import type { Task } from "@/types/deric-os";

interface DailyPlanCardProps {
  tasks: Task[];
}

export function DailyPlanCard({ tasks }: DailyPlanCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Today&apos;s Plan
      </p>

      {tasks.length > 0 ? (
        <ol className="mt-5 space-y-3">
          {tasks.map((task, index) => (
            <li
              key={task.id}
              className="text-sm leading-relaxed text-[var(--color-foreground)]"
            >
              <span className="font-semibold tabular-nums">{index + 1}.</span>{" "}
              {task.title} — {task.project} — {task.priority}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-5 text-sm text-[var(--color-muted)]">
          Nenhuma tarefa aberta para planejar hoje.
        </p>
      )}
    </section>
  );
}
