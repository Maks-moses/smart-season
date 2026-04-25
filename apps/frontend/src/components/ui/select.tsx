"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const selectClasses =
  "w-full rounded-field border border-moss/15 bg-white px-4 py-3 text-sm text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] outline-none transition focus:border-moss/40 focus:ring-4 focus:ring-leaf/15 disabled:cursor-not-allowed disabled:bg-mist/70 disabled:text-ink-soft";

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => {
    return <select ref={ref} className={cn(selectClasses, className)} {...props} />;
  }
);

Select.displayName = "Select";
