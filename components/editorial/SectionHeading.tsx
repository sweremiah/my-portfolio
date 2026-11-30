import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: string;
  count?: number;
  action?: ReactNode;
};

export default function SectionHeading({
  id,
  title,
  count,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-y border-dashed border-line bg-soft/40 px-5 py-2.5 sm:px-6">
      <h2
        id={id}
        className="m-0 text-[13.5px] font-semibold tracking-[-0.01em] text-ink"
      >
        {title}
      </h2>
      <div className="flex items-center gap-3">
        {action}
        {count !== undefined && (
          <span
            aria-hidden="true"
            className="font-mono text-[11px] text-muted tabular-nums"
          >
            {String(count).padStart(2, "0")}
          </span>
        )}
      </div>
    </div>
  );
}
