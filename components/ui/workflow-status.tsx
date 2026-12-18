import type { HTMLAttributes } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  ScanSearch,
  Send,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

export type WorkflowState =
  | "in-progress"
  | "in-review"
  | "submitted"
  | "pending"
  | "completed";

const STATE_CONFIG: Record<
  WorkflowState,
  { defaultLabel: string; icon: LucideIcon; tone: string }
> = {
  "in-progress": {
    defaultLabel: "In progress",
    icon: CircleDashed,
    tone: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  "in-review": {
    defaultLabel: "In review",
    icon: ScanSearch,
    tone: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  submitted: {
    defaultLabel: "Submitted",
    icon: Send,
    tone: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
  pending: {
    defaultLabel: "Pending",
    icon: AlertTriangle,
    tone: "border-zinc-500/25 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
  },
  completed: {
    defaultLabel: "Completed",
    icon: CheckCircle2,
    tone: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
};

export function mapWorkStatus(rawStatus: string): WorkflowState {
  const lower = rawStatus.toLowerCase();
  if (lower.includes("progress")) return "in-progress";
  if (lower.includes("qa") || lower.includes("test") || lower.includes("review")) {
    return "in-review";
  }
  if (lower.includes("demo") || lower.includes("submit")) return "submitted";
  if (lower.includes("done") || lower.includes("complete")) return "completed";
  return "pending";
}

type WorkflowStatusBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  state: WorkflowState;
  label?: string;
};

export function WorkflowStatusBadge({
  state,
  label,
  className,
  ...props
}: WorkflowStatusBadgeProps) {
  const config = STATE_CONFIG[state];
  const Icon = config.icon;
  const text = label ?? config.defaultLabel;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium tracking-tight",
        config.tone,
        className
      )}
      {...props}
    >
      <Icon size={12} strokeWidth={2.2} aria-hidden="true" className="shrink-0" />
      <span>{text}</span>
    </span>
  );
}
