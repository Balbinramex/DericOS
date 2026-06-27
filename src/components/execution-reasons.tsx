interface ExecutionReasonsProps {
  score: number;
  reasons: string[];
}

export function ExecutionReasons({ score, reasons }: ExecutionReasonsProps) {
  return (
    <div className="mt-6 space-y-3 border-t border-[var(--color-border)] pt-6">
      <p className="text-sm text-[var(--color-muted)]">
        Score:{" "}
        <span className="font-semibold tabular-nums text-[var(--color-foreground)]">
          {score}
        </span>
      </p>
      {reasons.length > 0 && (
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)]">
            Motivos
          </p>
          <ul className="mt-3 space-y-2">
            {reasons.map((reason) => (
              <li
                key={reason}
                className="flex items-start gap-2 text-sm text-[var(--color-muted)]"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                {reason}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
