import { QuickCapture } from "@/components/quick-capture";
import { TaskList } from "@/components/task-list";

export default function TasksPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
          Tasks
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Lista completa de tarefas por projeto e status.
        </p>
      </div>
      <QuickCapture />
      <TaskList />
    </div>
  );
}
