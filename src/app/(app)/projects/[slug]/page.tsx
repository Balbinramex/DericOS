import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockersCard } from "@/components/blockers-card";
import { DecisionsCard } from "@/components/decisions-card";
import { GoalCard } from "@/components/goal-card";
import { MilestoneCard } from "@/components/milestone-card";
import { NextProjectActionCard } from "@/components/next-project-action-card";
import { NotesCard } from "@/components/notes-card";
import { ProductionPassList } from "@/components/production-pass-list";
import { ProjectHeader } from "@/components/project-header";
import { ProjectTaskList } from "@/components/project-task-list";
import { SprintCard } from "@/components/sprint-card";
import {
  getAllProjectSlugs,
  getProjectWorkspace,
} from "@/lib/project-workspaces";

interface ProjectWorkspacePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectWorkspacePage({
  params,
}: ProjectWorkspacePageProps) {
  const { slug } = await params;
  const workspace = getProjectWorkspace(slug);

  if (!workspace) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <Link
        href="/projects"
        className="inline-flex text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-foreground)]"
      >
        ← Voltar para Projects
      </Link>

      <ProjectHeader
        name={workspace.name}
        pillar={workspace.pillar}
        status={workspace.status}
        priority={workspace.priority}
        currentSprint={workspace.currentSprint}
      />

      <NextProjectActionCard
        slug={workspace.slug}
        projectName={workspace.name}
        action={workspace.nextAction}
      />

      <GoalCard goal={workspace.goal} />

      <div className="grid gap-6 lg:grid-cols-2">
        <MilestoneCard milestone={workspace.milestone} />
        <SprintCard sprint={workspace.sprint} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ProductionPassList
          slug={workspace.slug}
          defaultPasses={workspace.productionPasses}
        />
        <ProjectTaskList
          slug={workspace.slug}
          projectName={workspace.name}
          defaultTasks={workspace.tasks}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BlockersCard blockers={workspace.blockers} />
        <DecisionsCard decisions={workspace.decisions} />
      </div>

      <NotesCard notes={workspace.notes} />
    </div>
  );
}
