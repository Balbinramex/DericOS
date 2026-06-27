import { ActiveFocusCard } from "@/components/active-focus-card";
import { ConnectedSystems } from "@/components/connected-systems";
import { DashboardKpis } from "@/components/dashboard-kpis";
import { MissionCard } from "@/components/mission-card";
import { NextActionCard } from "@/components/next-action-card";
import { FocusProjectList } from "@/components/project-card";
import { SystemSignalsSection } from "@/components/system-signals-section";
import { SystemStatus } from "@/components/system-status";
import { getBalbinoIntegrationStatus } from "@/integrations/balbino/adapter";
import { getPerformanceIntegrationStatus } from "@/integrations/performance/adapter";
import { getCommandCenterInsight } from "@/lib/command-center-insight";
import { FOCUS_PROJECTS } from "@/lib/mock-data";

export default async function DashboardPage() {
  const [balbinoStatus, performanceStatus] = await Promise.all([
    getBalbinoIntegrationStatus(),
    getPerformanceIntegrationStatus(),
  ]);

  const cooInsight = getCommandCenterInsight(balbinoStatus, performanceStatus);

  return (
    <div className="space-y-10">
      <div className="flex justify-end">
        <SystemStatus />
      </div>

      <MissionCard cooInsight={cooInsight} />

      <div className="mx-auto max-w-6xl space-y-8">
        <SystemSignalsSection
          balbinoStatus={balbinoStatus}
          performanceStatus={performanceStatus}
        />
        <DashboardKpis />
        <div className="grid gap-6 lg:grid-cols-2">
          <NextActionCard
            signals={{
              balbino: balbinoStatus,
              performance: performanceStatus,
            }}
          />
          <ActiveFocusCard
            signals={{
              balbino: balbinoStatus,
              performance: performanceStatus,
            }}
          />
        </div>
        <FocusProjectList projects={FOCUS_PROJECTS} />
        <ConnectedSystems />
      </div>
    </div>
  );
}
