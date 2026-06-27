import {
  MISSION_META,
  MISSION_OF_THE_DAY,
} from "@/lib/mock-data";

interface MissionCardProps {
  cooInsight: string;
}

export function MissionCard({ cooInsight }: MissionCardProps) {
  return (
    <section className="-mx-4 border-y border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-10 lg:-mx-8 lg:px-8 lg:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-12">
        <div className="space-y-8">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
              DERIC OS
            </p>
            <p className="text-sm text-[var(--color-muted)]">Command Center</p>
          </div>

          <div className="space-y-5">
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-foreground)] lg:text-4xl">
              Bom dia, Deric.
            </h1>
            <p className="text-base text-[var(--color-muted)] lg:text-lg">
              Hoje existe apenas uma missão.
            </p>
            <blockquote className="border-l-2 border-[var(--color-accent)] pl-5 text-xl font-medium leading-relaxed text-[var(--color-foreground)] lg:text-2xl lg:leading-relaxed">
              &ldquo;{MISSION_OF_THE_DAY}&rdquo;
            </blockquote>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-[var(--color-foreground)]">
                  Missão
                </span>
                <span className="tabular-nums font-semibold text-[var(--color-foreground)]">
                  {MISSION_META.progress}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                <div
                  className="h-full rounded-full bg-[var(--color-accent)] transition-all"
                  style={{ width: `${MISSION_META.progress}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Iniciar missão
          </button>

          <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-[var(--color-border)] pt-8">
            <div className="space-y-1.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Impacto
              </p>
              <p className="text-base tracking-wider text-[var(--color-foreground)]">
                {MISSION_META.impact}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Tempo estimado
              </p>
              <p className="text-base font-medium text-[var(--color-foreground)]">
                {MISSION_META.estimatedTime}
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Projeto
              </p>
              <p className="text-base font-medium text-[var(--color-foreground)]">
                {MISSION_META.pillar}
              </p>
            </div>
          </div>
        </div>

        <aside className="flex flex-col justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 lg:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
            COO AI
          </p>
          <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)] lg:text-[15px] lg:leading-7">
            &ldquo;{cooInsight}&rdquo;
          </p>
        </aside>
      </div>
    </section>
  );
}
