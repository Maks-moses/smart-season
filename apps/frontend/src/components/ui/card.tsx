import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type CardTone = "default" | "muted" | "dark";

const toneClasses: Record<CardTone, string> = {
  default: "border border-moss/10 bg-surface shadow-panel",
  muted: "border border-moss/10 bg-mist/80",
  dark: "border border-white/10 bg-ink text-white shadow-elevated"
};

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
}

export function Card({ className, tone = "default", ...props }: CardProps) {
  return <div className={cn("rounded-panel", toneClasses[tone], className)} {...props} />;
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-3", className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("font-display text-2xl font-semibold leading-tight text-balance", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("max-w-2xl text-sm leading-6 text-ink-soft", className)} {...props} />;
}
