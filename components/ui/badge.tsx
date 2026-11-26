import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border font-mono text-[11px] leading-tight transition-colors",
  {
    variants: {
      tone: {
        neutral: "border-line bg-surface-subtle/70 px-2 py-0.5 text-ink-secondary",
        muted: "border-line bg-surface px-2 py-0.5 text-muted",
        pill: "rounded-full border-line bg-surface-subtle px-2.5 py-0.5 text-ink-secondary",
        emerald:
          "rounded-full border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-300",
        amber:
          "rounded-full border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-amber-700 dark:text-amber-300",
        sky:
          "rounded-full border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-sky-700 dark:text-sky-300",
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
