import { DailyPageContent } from "@/components/daily-page-content";
import { getBalbinoIntegrationStatus } from "@/integrations/balbino/adapter";
import { getPerformanceIntegrationStatus } from "@/integrations/performance/adapter";

export default async function DailyPage() {
  const [balbinoStatus, performanceStatus] = await Promise.all([
    getBalbinoIntegrationStatus(),
    getPerformanceIntegrationStatus(),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
          Daily Review
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
          Bom dia, Deric.
        </h1>
      </header>

      <DailyPageContent
        signals={{
          balbino: balbinoStatus,
          performance: performanceStatus,
        }}
      />
    </div>
  );
}
