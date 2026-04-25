"use client";

import type { FieldStatus } from "@/lib/types/api";
import { cn } from "@/lib/utils/cn";

const styles: Record<FieldStatus, string> = {
  ACTIVE: "border border-leaf/30 bg-leaf/15 text-moss",
  AT_RISK: "border border-clay/25 bg-clay/12 text-clay",
  COMPLETED: "border border-ink/10 bg-ink/8 text-ink"
};

export function StatusBadge({ status }: { status: FieldStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em]",
        styles[status]
      )}
    >
      {status.replace("_", " ")}
    </span>
  );
}
