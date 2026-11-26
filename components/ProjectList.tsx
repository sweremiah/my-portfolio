import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/portfolio";

export default function ProjectList({
  projects,
  fullDetails = false,
}: {
  projects: Project[];
  fullDetails?: boolean;
}) {
  return (
    <div className="grid gap-3.5">
      {projects.map((project) => (
        <article
          key={project.id}
          id={fullDetails ? project.id : undefined}
          className="card-surface group scroll-mt-24 rounded-lg p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-ink">
                  {fullDetails ? (
                    project.title
                  ) : (
                    <Link
                      href={`/projects#${project.id}`}
                      className="transition-colors hover:underline underline-offset-4"
                    >
                      {project.title}
                    </Link>
                  )}
                </h3>
                <Badge tone="neutral" className="text-[10px]">
                  {project.category}
                </Badge>
              </div>
              <p className="mt-1 font-mono text-xs text-muted">
                {project.company}
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
              {project.period}
            </span>
          </div>

          <div className="mt-3">
            {!fullDetails && project.summary ? (
              <>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>
                {(project.contribution || project.result) && (
                  <dl className="mt-3 grid gap-2.5 rounded-md border border-line bg-surface-subtle/50 p-3 text-xs leading-relaxed">
                    {project.contribution && (
                      <div>
                        <dt className="font-mono text-[11px] font-medium text-ink">
                          Role
                        </dt>
                        <dd className="mt-0.5 text-muted">
                          {project.contribution}
                        </dd>
                      </div>
                    )}
                    {project.result && (
                      <div className="border-t border-line pt-2.5">
                        <dt className="font-mono text-[11px] font-medium text-ink">
                          Outcome
                        </dt>
                        <dd className="mt-0.5 text-ink-secondary">
                          {project.result}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}
              </>
            ) : (
              <ul className="space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-muted list-disc marker:text-line-strong">
                {project.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} tone="muted">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              {project.isPrivate && (
                <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                  <Lock size={11} aria-hidden="true" />
                  Confidential
                </span>
              )}
              {!fullDetails && (
                <Link
                  href={`/projects#${project.id}`}
                  aria-label={`View project details: ${project.title}`}
                  className="inline-flex items-center gap-0.5 font-medium text-ink transition-colors hover:underline underline-offset-4"
                >
                  Details
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-ink transition-colors hover:underline underline-offset-4"
                >
                  {project.id === "manna-app" ? "Live app" : "Repository"}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
