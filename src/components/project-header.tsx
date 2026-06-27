import type { Pillar, Priority, ProjectStatus } from "@/types/deric-os";

const priorityStyles: Record<Priority, string> = {
  S: "bg-[var(--color-accent)] text-white",
  A: "bg-stone-200 text-stone-800",
  B: "bg-stone-100 text-stone-600",
  C: "bg-stone-50 text-stone-500",
};

const statusStyles: Record<ProjectStatus, string> = {
  Active: "text-emerald-700 bg-emerald-50",
  Parked: "text-amber-700 bg-amber-50",
  "Slow Burn": "text-stone-600 bg-stone-100",
};

interface ProjectHeaderProps {
  name: string;
  pillar: Pillar;
  status: ProjectStatus;
  priority: Priority;
  currentSprint: string;
}

export function ProjectHeader({
  name,
  pillar,
  status,
  priority,
  currentSprint,
}: ProjectHeaderProps) {
  return (
    <header className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-foreground)] lg:text-3xl">
        {name}
      </h1>
      <div className="mt-6 flex flex-wrap gap-3">
        <MetaBadge label="Pilar" value={pillar} />
        <MetaBadge
          label="Status"
          value={status}
          className={statusStyles[status]}
        />
        <MetaBadge
          label="Prioridade"
          value={priority}
          className={priorityStyles[priority]}
        />
        <MetaBadge label="Sprint Atual" value={currentSprint} wide />
      </div>
    </header>
  );
}

function MetaBadge({
  label,
  value,
  className,
  wide,
}: {
  label: string;
  value: string;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 ${wide ? "min-w-[200px] flex-1" : ""}`}
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)]">
        {label}
      </p>
      <p
        className={`mt-1 text-sm font-medium text-[var(--color-foreground)] ${className ? `inline-flex rounded-md px-2 py-0.5 text-xs ${className}` : ""}`}
      >
        {value}
      </p>
    </div>
  );
}
