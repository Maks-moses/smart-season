"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const inputClasses =
  "w-full rounded-field border border-moss/15 bg-white px-4 py-3 text-sm text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] outline-none transition placeholder:text-ink-soft/70 focus:border-moss/40 focus:ring-4 focus:ring-leaf/15 disabled:cursor-not-allowed disabled:bg-mist/70 disabled:text-ink-soft";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return <input ref={ref} className={cn(inputClasses, className)} {...props} />;
  }
);

Input.displayName = "Input";
