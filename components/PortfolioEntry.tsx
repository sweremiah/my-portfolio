import type { ReactNode } from "react";
import Link from "next/link";

type PortfolioEntryProps = {
  id?: string;
  title: string;
  subtitle?: string;
  period?: string;
  href?: string;
  stack?: string[];
  children: ReactNode;
};

export default function PortfolioEntry({
  id,
  title,
  subtitle,
  period,
  href,
  stack,
  children,
}: PortfolioEntryProps) {
  return (
    <article id={id} className="portfolio-entry">
      <div className="entry-heading">
        <h3>
          {href ? (
            <Link href={href}>{title} →</Link>
          ) : title}
        </h3>
        {period && <span className="entry-period">{period}</span>}
      </div>
      {subtitle && <p className="entry-subtitle">{subtitle}</p>}
      <div className="entry-content">{children}</div>
      {stack && <p className="entry-stack">{stack.join(" · ")}</p>}
    </article>
  );
}
