import { SYSTEM_STATUS } from "@/lib/mock-data";

export function SystemStatus() {
  return (
    <div className="text-right">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-foreground)]">
        SYSTEM STATUS
      </p>
      <p className="mt-2 flex items-center justify-end gap-2 text-sm font-medium text-[var(--color-foreground)]">
        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
        {SYSTEM_STATUS.mode}
      </p>
      <p className="mt-1 text-xs text-[var(--color-muted)]">
        {SYSTEM_STATUS.syncMessage}
      </p>
    </div>
  );
}
