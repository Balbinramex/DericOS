"use client";

import { useCallback, useEffect, useState } from "react";
import {
  mergePassesWithStored,
  subscribeStorageUpdate,
  toggleProjectPass,
} from "@/lib/local-state";
import type { ProductionPass } from "@/types/project-workspace";

interface ProductionPassListProps {
  slug: string;
  defaultPasses: ProductionPass[];
}

export function ProductionPassList({
  slug,
  defaultPasses,
}: ProductionPassListProps) {
  const [passes, setPasses] = useState(defaultPasses);

  useEffect(() => {
    const refresh = () => setPasses(mergePassesWithStored(slug, defaultPasses));
    refresh();
    return subscribeStorageUpdate(refresh);
  }, [slug, defaultPasses]);

  const handleToggle = useCallback(
    (passId: number, completed: boolean) => {
      toggleProjectPass(slug, passId, completed);
    },
    [slug],
  );

  return (
    <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-foreground)]">
        Production Passes
      </p>
      <ul className="mt-5 space-y-3">
        {passes.map((pass) => (
          <li
            key={pass.id}
            className="flex items-center gap-3 text-sm text-[var(--color-foreground)]"
          >
            <button
              type="button"
              onClick={() => handleToggle(pass.id, pass.completed)}
              aria-label={`Alternar ${pass.name}`}
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs transition-colors ${
                pass.completed
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-background)] text-transparent hover:border-[var(--color-muted)]"
              }`}
            >
              ✓
            </button>
            <span className={pass.completed ? "text-[var(--color-muted)]" : ""}>
              {pass.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
