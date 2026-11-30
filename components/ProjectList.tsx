import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { isExternalUrl, parseBold } from "@/lib/utils";
import type { Project } from "@/data/portfolio";

export default function ProjectList({
  projects,
  fullDetails = false,
}: {
  projects: Project[];
  fullDetails?: boolean;
}) {
  if (!fullDetails) {
    return (
      <div className="divide-y divide-line">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group px-5 py-4 transition-colors hover:bg-soft/20 sm:px-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="m-0 text-[15px] font-medium tracking-[-0.015em] text-ink">
                  <Link
                    href={`/projects#${project.id}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 font-mono text-[11.5px] text-muted">
                  {project.company}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[11.5px] text-muted tabular-nums">
                {project.period}
              </span>
            </div>

            <p className="mt-2 text-[13.5px] leading-[1.6] text-muted">
              {project.summary ?? project.contributions[0]}
            </p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="divide-y divide-line">
      {projects.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="group scroll-mt-24 px-5 py-5 transition-colors hover:bg-soft/20 target:bg-soft/35 sm:px-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="m-0 text-[15.5px] font-medium tracking-[-0.015em] text-ink">
                  {project.title}
                </h3>
                <Badge tone="muted" className="text-[10px]">
                  {project.category}
                </Badge>
              </div>
              <p className="mt-1 font-mono text-[11.5px] text-muted">
                {project.company}
              </p>
            </div>
            <span className="shrink-0 font-mono text-[11.5px] text-muted tabular-nums">
              {project.period}
            </span>
          </div>

          <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
            {project.contributions.map((contribution) => (
              <li key={contribution}>{parseBold(contribution)}</li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-line pt-3">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} tone="muted">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px]">
              {project.isPrivate && (
                <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                  <Lock size={11} aria-hidden="true" />
                  Confidential
                </span>
              )}
              {isExternalUrl(project.link) && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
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
