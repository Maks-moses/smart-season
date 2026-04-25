"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const textareaClasses =
  "w-full rounded-field border border-moss/15 bg-white px-4 py-3 text-sm text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] outline-none transition placeholder:text-ink-soft/70 focus:border-moss/40 focus:ring-4 focus:ring-leaf/15 disabled:cursor-not-allowed disabled:bg-mist/70 disabled:text-ink-soft";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return <textarea ref={ref} className={cn(textareaClasses, className)} {...props} />;
});

Textarea.displayName = "Textarea";
