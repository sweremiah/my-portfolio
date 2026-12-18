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
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-0 sm:px-6">
      <h2
        id={id}
        className="m-0 text-[14px] font-normal tracking-[-0.01em] text-muted"
      >
        {title}
      </h2>
      {action && <div className="flex items-center gap-3">{action}</div>}
    </div>
  );
}
