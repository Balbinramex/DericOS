import { ExecutionReasons } from "@/components/execution-reasons";
import type { ExecutionRecommendation } from "@/lib/execution-engine";

const EMPTY_MESSAGE =
  "Nenhuma ação pendente. Revise seus objetivos ou crie uma nova tarefa.";

interface DailyRecommendationCardProps {
  recommendation: ExecutionRecommendation;
}

export function DailyRecommendationCard({
  recommendation,
}: DailyRecommendationCardProps) {
  const hasRecommendation = recommendation.recommendedTask !== null;

  return (
    <section className="rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Today&apos;s Recommendation
      </p>

      {hasRecommendation ? (
        <>
          <h2 className="mt-4 text-xl font-semibold leading-relaxed text-[var(--color-foreground)]">
            {recommendation.recommendedTask!.title}
          </h2>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            <span className="font-medium text-[var(--color-foreground)]">
              Projeto:{" "}
            </span>
            {recommendation.recommendedTask!.project}
          </p>
          <ExecutionReasons
            score={recommendation.score}
            reasons={recommendation.reasons}
          />
        </>
      ) : (
        <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)]">
          {EMPTY_MESSAGE}
        </p>
      )}
    </section>
  );
}
