import { PERFORMANCE_INTEGRATION_PAUSED_MESSAGE } from "@/lib/integration-config";

export function PerformancePausedNotice() {
  return (
    <p className="text-sm text-[var(--color-muted)]">
      {PERFORMANCE_INTEGRATION_PAUSED_MESSAGE}
    </p>
  );
}
