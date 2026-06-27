import type { ProjectMilestone } from "@/types/project-workspace";

interface MilestoneCardProps {
  milestone: ProjectMilestone;
}

export function MilestoneCard({ milestone }: MilestoneCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Milestone Atual
      </p>
      <h2 className="mt-4 text-lg font-semibold text-[var(--color-foreground)]">
        {milestone.name}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
        {milestone.description}
      </p>

      <div className="mt-6 flex items-center justify-between text-sm">
        <span className="text-[var(--color-muted)]">Progresso</span>
        <span className="font-semibold tabular-nums text-[var(--color-foreground)]">
          {milestone.progress}%
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-100">
        <div
          className="h-full rounded-full bg-[var(--color-accent)] transition-all"
          style={{ width: `${milestone.progress}%` }}
        />
      </div>
    </section>
  );
}
