import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ContentSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  moreHref?: string;
  moreLabel?: string;
};

export default function ContentSection({
  id,
  title,
  children,
  moreHref,
  moreLabel,
}: ContentSectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-28 px-4 py-8 sm:px-6 sm:py-9"
      aria-labelledby={`${id}-heading`}
    >
      <h2
        id={`${id}-heading`}
        className="mb-5 text-lg font-semibold tracking-[-0.025em] text-ink"
      >
        {title}
      </h2>
      {children}
      {moreHref && (
        <Link
          href={moreHref}
          className="group mt-5 inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          <span>{moreLabel}</span>
          <ArrowRight
            size={13}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </section>
  );
}
