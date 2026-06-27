import Link from "next/link";
import type { Priority, Project, ProjectStatus } from "@/types/deric-os";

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

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-shadow hover:border-[var(--color-accent)]/20 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-[var(--color-foreground)]">
          {project.name}
        </h3>
        <span
          className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${priorityStyles[project.priority]}`}
        >
          {project.priority}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-muted)]">Pilar</span>
          <span className="font-medium text-[var(--color-foreground)]">
            {project.pillar}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-muted)]">Status</span>
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-medium ${statusStyles[project.status]}`}
          >
            {project.status}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-muted)]">Sprint</span>
          <span className="text-right font-medium text-[var(--color-foreground)]">
            {project.currentSprint}
          </span>
        </div>
      </div>
    </Link>
  );
}

interface FocusProjectListProps {
  projects: string[];
}

export function FocusProjectList({ projects }: FocusProjectListProps) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <h3 className="text-xs font-medium uppercase tracking-widest text-[var(--color-muted)]">
        Projetos em foco
      </h3>
      <ul className="mt-4 space-y-2">
        {projects.map((name) => (
          <li
            key={name}
            className="flex items-center gap-3 text-sm text-[var(--color-foreground)]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
