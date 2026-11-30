import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/editorial/SectionHeading";
import CompanyLogo from "@/components/icons/CompanyLogo";
import { experience, leadershipExperience, projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function ResumeExperience() {
  return (
    <div>
      <section aria-labelledby="professional-experience-heading">
        <SectionHeading
          id="professional-experience-heading"
          title="Professional experience"
          count={experience.length}
        />
        <div className="divide-y divide-line">
          {experience.map((job) => {
            const relatedProjects = projects.filter(
              (project) => project.company === job.company
            );
            return (
              <article
                key={job.id}
                id={job.id}
                className="scroll-mt-24 px-5 py-5 transition-colors target:bg-soft/35 sm:px-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="m-0 flex flex-wrap items-center gap-2 text-[15.5px] font-medium tracking-[-0.015em] text-ink">
                      <CompanyLogo id={job.id} size={18} />
                      <Link
                        href={`/experiences#${job.id}`}
                        className="transition-colors hover:text-accent"
                      >
                        {job.company}
                      </Link>
                    </h3>
                    <p className="mt-0.5 text-[13.5px] text-ink-secondary">
                      {job.role}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="m-0 font-mono text-[11.5px] text-ink tabular-nums">
                      {job.period}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      {job.type} · {job.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{parseBold(bullet)}</li>
                  ))}
                </ul>

                {job.stack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-dashed border-line pt-3">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="tactile-surface inline-flex items-center rounded-[6px] px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {relatedProjects.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-dashed border-line pt-3 text-xs">
                    <span className="font-mono text-[11px] text-muted">
                      Projects:
                    </span>
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.id}
                        href={`/projects#${project.id}`}
                        className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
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

      <section aria-labelledby="leadership-experience-heading" className="pt-6">
        <SectionHeading
          id="leadership-experience-heading"
          title="Leadership experience"
          count={leadershipExperience.length}
        />
        <div className="divide-y divide-line">
          {leadershipExperience.map((entry) => (
            <article
              key={entry.id}
              id={entry.id}
              className="scroll-mt-24 px-5 py-5 transition-colors target:bg-soft/35 sm:px-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="m-0 text-[15px] font-medium tracking-[-0.015em] text-ink">
                    {entry.organization}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] text-ink-secondary">
                    {entry.role}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11.5px] text-muted tabular-nums">
                  {entry.period}
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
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
