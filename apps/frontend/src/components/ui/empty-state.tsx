import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-panel border border-dashed border-moss/20 bg-white/75 px-6 py-10 text-center",
        className
      )}
      {...props}
    >
      {title ? <p className="font-display text-xl font-semibold text-ink">{title}</p> : null}
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink-soft">{description}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
