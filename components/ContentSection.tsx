import Link from "next/link";
import type { ReactNode } from "react";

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
    <section id={id} className="content-section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
      {moreHref && (
        <Link className="more-link" href={moreHref}>
          {moreLabel} →
        </Link>
      )}
    </section>
  );
}
