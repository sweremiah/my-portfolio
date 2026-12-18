import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border font-mono text-[11px] leading-tight transition-colors",
  {
    variants: {
      tone: {
        neutral: "border-line bg-soft/75 px-2 py-0.5 text-ink-secondary",
        muted: "border-line bg-surface/80 px-2 py-0.5 text-muted",
        accent:
          "rounded-full border-accent/25 bg-accent/10 px-2.5 py-0.5 font-medium text-accent",
        coral:
          "rounded-full border-clay/25 bg-clay/10 px-2.5 py-0.5 font-medium text-clay",
        pill: "rounded-full border-line bg-surface px-2.5 py-0.5 text-ink-secondary",
        indigo:
          "rounded-full border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-medium text-indigo-700 dark:text-indigo-300",
        emerald:
          "rounded-full border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-700 dark:text-emerald-300",
        amber:
          "rounded-full border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-medium text-amber-800 dark:text-amber-300",
        violet:
          "rounded-full border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 font-medium text-violet-700 dark:text-violet-300",
        rose:
          "rounded-full border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 font-medium text-rose-700 dark:text-rose-300",
        sky: "rounded-full border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 font-medium text-sky-700 dark:text-sky-300",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  }
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
