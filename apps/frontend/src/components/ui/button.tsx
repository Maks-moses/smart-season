"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "subtle" | "danger";
type ButtonSize = "md" | "sm";
type ButtonShape = "field" | "pill";

const baseClasses =
  "inline-flex items-center justify-center gap-2 font-medium focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-leaf/20 disabled:pointer-events-none disabled:opacity-60";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-moss text-white shadow-[0_18px_34px_-22px_rgba(63,111,74,0.8)] hover:bg-ink",
  secondary: "border border-moss/15 bg-white text-ink hover:border-moss/30 hover:bg-mist/80",
  subtle: "border border-transparent bg-mist text-ink-soft hover:border-moss/12 hover:bg-white",
  danger: "border border-clay/25 bg-white text-clay hover:bg-clay/10"
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-sm",
  sm: "min-h-9 px-4 text-sm"
};

const shapeClasses: Record<ButtonShape, string> = {
  field: "rounded-field",
  pill: "rounded-pill"
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  shape = "field",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        shapeClasses[shape],
        className
      )}
      {...props}
    />
  );
}
