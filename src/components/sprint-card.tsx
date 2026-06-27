import type { ProjectSprint } from "@/types/project-workspace";

interface SprintCardProps {
  sprint: ProjectSprint;
}

export function SprintCard({ sprint }: SprintCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Sprint Atual
      </p>
      <h2 className="mt-4 text-lg font-semibold text-[var(--color-foreground)]">
        {sprint.name}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
        <span className="font-medium text-[var(--color-foreground)]">
          Objetivo:{" "}
        </span>
        {sprint.objective}
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <SprintMeta label="Data início" value={sprint.startDate} />
        <SprintMeta label="Data fim" value={sprint.endDate} />
        <SprintMeta label="Status" value={sprint.status} highlight />
      </div>
    </section>
  );
}

function SprintMeta({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3">
      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)]">
        {label}
      </p>
      <p
        className={`mt-1 text-sm font-medium ${highlight ? "text-emerald-700" : "text-[var(--color-foreground)]"}`}
      >
        {value}
      </p>
    </div>
  );
}
