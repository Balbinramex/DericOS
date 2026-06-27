import type { ProjectGoal } from "@/types/project-workspace";

interface GoalCardProps {
  goal: ProjectGoal;
}

export function GoalCard({ goal }: GoalCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Objetivo
      </p>
      <h2 className="mt-4 text-xl font-semibold text-[var(--color-foreground)] lg:text-2xl">
        {goal.title}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] lg:text-[15px] lg:leading-7">
        {goal.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <div>
          <span className="text-[var(--color-muted)]">Deadline: </span>
          <span className="font-medium text-[var(--color-foreground)]">
            {goal.deadline}
          </span>
        </div>
        <div>
          <span className="text-[var(--color-muted)]">Progresso: </span>
          <span className="font-semibold tabular-nums text-[var(--color-foreground)]">
            {goal.progress}%
          </span>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-[var(--color-accent)] transition-all"
          style={{ width: `${goal.progress}%` }}
        />
      </div>
    </section>
  );
}
