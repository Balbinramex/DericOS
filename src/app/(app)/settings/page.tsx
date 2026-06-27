import { ResetLocalDataButton } from "@/components/reset-local-data-button";
import { APP_SETTINGS } from "@/lib/mock-data";

const settingsFields = [
  { label: "Nome do sistema", value: APP_SETTINGS.systemName },
  { label: "Versão", value: APP_SETTINGS.version },
  { label: "Modo", value: APP_SETTINGS.mode },
  { label: "Status", value: APP_SETTINGS.status },
] as const;

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--color-foreground)]">
          Settings
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Configurações do sistema.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        {settingsFields.map((field, index) => (
          <div
            key={field.label}
            className={`flex items-center justify-between px-5 py-4 ${
              index < settingsFields.length - 1
                ? "border-b border-[var(--color-border)]"
                : ""
            }`}
          >
            <span className="text-sm text-[var(--color-muted)]">
              {field.label}
            </span>
            <span className="text-sm font-medium text-[var(--color-foreground)]">
              {field.value}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--color-foreground)]">
              Reset Local Data
            </p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Remove tarefas, status e passes salvos no navegador.
            </p>
          </div>
          <ResetLocalDataButton />
        </div>
      </div>
    </div>
  );
}
