import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/lib/mock-data";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
          Projects
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Todos os projetos ativos e em pausa.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
