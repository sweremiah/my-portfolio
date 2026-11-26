import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience, leadershipExperience, projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function ResumeExperience() {
  return (
    <div className="space-y-8">
      <section aria-labelledby="professional-experience-heading">
        <h3
          id="professional-experience-heading"
          className="mb-3.5 font-mono text-xs font-medium uppercase tracking-wider text-muted"
        >
          Professional experience
        </h3>
        <div className="grid gap-3.5">
          {experience.map((job) => {
            const relatedProjects = projects.filter(
              (project) => project.company === job.company
            );
            return (
              <article
                key={job.id}
                id={job.id}
                className="scroll-mt-28 rounded-lg border border-line bg-surface p-4 target:border-ink sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-[16px] font-semibold tracking-[-0.02em] text-ink">
                      <Link
                        href={`/experiences#${job.id}`}
                        className="hover:underline underline-offset-4"
                      >
                        {job.company}
                      </Link>
                    </h4>
                    <p className="mt-0.5 text-sm text-ink-secondary">
                      {job.role}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs text-ink tabular-nums">
                      {job.period}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      {job.type} · {job.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-muted list-disc marker:text-line-strong">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{parseBold(bullet)}</li>
                  ))}
                </ul>

                {job.stack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-surface-subtle/60 px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {relatedProjects.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-3 text-xs">
                    <span className="font-mono text-[11px] text-muted">
                      Projects:
                    </span>
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.id}
                        href={`/projects#${project.id}`}
                        className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                      >
                        {project.title}
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="leadership-experience-heading">
        <h3
          id="leadership-experience-heading"
          className="mb-3.5 font-mono text-xs font-medium uppercase tracking-wider text-muted"
        >
          Leadership experience
        </h3>
        <div className="grid gap-3.5">
          {leadershipExperience.map((entry) => (
            <article
              key={entry.id}
              id={entry.id}
              className="scroll-mt-28 rounded-lg border border-line bg-surface p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="text-[15px] font-semibold tracking-[-0.015em] text-ink">
                    {entry.organization}
                  </h4>
                  <p className="mt-0.5 text-sm text-ink-secondary">
                    {entry.role}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
                  {entry.period}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-muted list-disc marker:text-line-strong">
                {entry.bullets.map((bullet) => (
                  <li key={bullet}>{parseBold(bullet)}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
