"use client";

import type { FieldStage } from "@/lib/types/api";
import { cn } from "@/lib/utils/cn";

const styles: Record<FieldStage, string> = {
  PLANTED: "border border-sun/40 bg-sun/25 text-ink",
  GROWING: "border border-leaf/30 bg-leaf/18 text-moss",
  READY: "border border-moss/20 bg-moss/12 text-moss",
  HARVESTED: "border border-ink/10 bg-ink/8 text-ink"
};

export function StageBadge({ stage }: { stage: FieldStage }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em]",
        styles[stage]
      )}
    >
      {stage.toLowerCase()}
    </span>
  );
}
