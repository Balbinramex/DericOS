import type { Goal } from "@/types/deric-os";
import { GOALS } from "@/lib/mock-data";

function GoalCard({ goal }: { goal: Goal }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-semibold text-[var(--color-foreground)]">
          {goal.title}
        </h3>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-[var(--color-foreground)]">
          {goal.progress}%
        </span>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-[var(--color-accent)] transition-all"
          style={{ width: `${goal.progress}%` }}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <div>
          <span className="text-[var(--color-muted)]">Deadline: </span>
          <span className="font-medium text-[var(--color-foreground)]">
            {goal.deadline}
          </span>
        </div>
        <div>
          <span className="text-[var(--color-muted)]">Pilar: </span>
          <span className="font-medium text-[var(--color-foreground)]">
            {goal.pillar}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function GoalsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
          Goals
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Objetivos principais e progresso.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {GOALS.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </div>
    </div>
  );
}
