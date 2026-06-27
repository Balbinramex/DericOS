import type { RealDataChecklistItem } from "@/lib/integration-config";

interface RealDataChecklistProps {
  items: RealDataChecklistItem[];
}

export function RealDataChecklist({ items }: RealDataChecklistProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="border-b border-[var(--color-border)] px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
          Real Data Checklist
        </p>
      </div>
      <ul className="divide-y divide-[var(--color-border)]">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center justify-between px-5 py-4"
          >
            <span className="text-sm text-[var(--color-muted)]">
              {item.label}
            </span>
            <span
              className={`text-sm font-medium ${
                item.checked
                  ? "text-emerald-700"
                  : "text-[var(--color-muted)]"
              }`}
            >
              {item.checked ? "OK" : "Pendente"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
