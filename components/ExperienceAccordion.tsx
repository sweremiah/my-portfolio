"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { experience, projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

function companyInitials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => !["Inc.", "Group", "Philippines"].includes(w))
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default function ExperienceAccordion() {
  return (
    <Accordion
      type="multiple"
      defaultValue={experience[0] ? [experience[0].id] : []}
      className="card-surface overflow-hidden rounded-lg"
    >
      {experience.map((job) => {
        const relatedProjects = projects.filter(
          (project) => project.company === job.company
        );
        return (
          <AccordionItem key={job.id} value={job.id}>
            <AccordionTrigger>
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface-subtle font-mono text-[11px] font-medium text-ink-secondary"
                >
                  {companyInitials(job.company)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-ink">
                      {job.company}
                    </h3>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {job.period}
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs text-muted">
                    <span className="text-ink-secondary">{job.role}</span>
                    <span className="font-mono text-[11px]">
                      {job.type} · {job.location}
                    </span>
                  </div>
                </div>
              </div>
            </AccordionTrigger>

            <AccordionContent>
              <ul className="space-y-2 pl-4 text-[13.5px] leading-relaxed text-muted list-disc marker:text-line-strong">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{parseBold(bullet)}</li>
                ))}
              </ul>

              {job.stack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <Badge key={tech} tone="muted">
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}

              {relatedProjects.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line pt-3 text-xs">
                  <span className="font-mono text-[11px] text-muted">
                    Related projects:
                  </span>
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.id}
                      href={`/projects#${project.id}`}
                      className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      {project.title}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
