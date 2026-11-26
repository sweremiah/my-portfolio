import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
    <article
      id={id}
      className="scroll-mt-24 rounded-lg border border-line bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-ink">
          {href ? (
            <Link
              href={href}
              className="group inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              <span>{title}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ) : (
            title
          )}
        </h3>
        {period && (
          <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
            {period}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="mt-1 text-sm font-medium text-ink-secondary">{subtitle}</p>
      )}
      <div className="mt-2.5 text-sm leading-relaxed text-muted">{children}</div>
      {stack && stack.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-line pt-3">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-line bg-surface-subtle/60 px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
