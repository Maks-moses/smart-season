import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function PageStatus({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-panel border border-dashed border-moss/20 bg-white/80 px-6 py-12 text-center text-sm text-ink-soft",
        className
      )}
      {...props}
    />
  );
}
