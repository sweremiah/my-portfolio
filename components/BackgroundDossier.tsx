"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Lock } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionHeading from "@/components/editorial/SectionHeading";
import AwardsList from "@/components/editorial/AwardsList";
import CompanyLogo from "@/components/icons/CompanyLogo";
import {
  awards,
  certifications,
  education,
  experience,
  leadershipExperience,
  profile,
  projects,
  techStack,
  type Project,
} from "@/data/portfolio";
import { isExternalUrl, parseBold } from "@/lib/utils";

const stackEntries = Object.entries(techStack);
const totalTools = stackEntries.reduce((sum, [, items]) => sum + items.length, 0);

const projectCategories: Array<"All" | Project["category"]> = [
  "All",
  "Enterprise",
  "Full Stack",
  "IoT",
  "AI / Computer Vision",
  "Automation",
];

export default function BackgroundDossier() {
  const [projectCategory, setProjectCategory] = useState<
    "All" | Project["category"]
  >("All");

  const filteredProjects =
    projectCategory === "All"
      ? projects
      : projects.filter((p) => p.category === projectCategory);

  return (
    <Tabs defaultValue="experience" className="w-full">
      <div className="px-5 pb-1 pt-5 sm:px-6">
        <TabsList
          aria-label="Background dossier sections"
          className="w-full justify-start"
        >
          <TabsTrigger value="experience">
            <span>Experience</span>
            <span className="font-mono text-[10.5px] opacity-65 tabular-nums">
              {experience.length}
            </span>
          </TabsTrigger>
          <TabsTrigger value="projects">
            <span>Projects</span>
            <span className="font-mono text-[10.5px] opacity-65 tabular-nums">
              {projects.length}
            </span>
          </TabsTrigger>
          <TabsTrigger value="stack">
            <span>Stack</span>
            <span className="font-mono text-[10.5px] opacity-65 tabular-nums">
              {totalTools}
            </span>
          </TabsTrigger>
          <TabsTrigger value="credentials">
            <span>Credentials</span>
            <span className="font-mono text-[10.5px] opacity-65 tabular-nums">
              {certifications.length + awards.length}
            </span>
          </TabsTrigger>
        </TabsList>
      </div>

      {/* Experience + Leadership + Education */}
      <TabsContent value="experience" className="mt-4">
        <section aria-labelledby="dossier-work-title">
          <SectionHeading
            id="dossier-work-title"
            title="Work experience"
            count={experience.length}
          />
          <Accordion
            type="multiple"
            defaultValue={experience[0] ? [experience[0].id] : []}
            className="w-full"
          >
            {experience.map((job) => {
              const related = projects.filter((p) => p.company === job.company);
              return (
                <AccordionItem key={job.id} value={job.id}>
                  <AccordionTrigger className="px-5 sm:px-6">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                        <div className="flex items-center gap-2">
                          <CompanyLogo id={job.id} size={17} />
                          <h3 className="m-0 text-[14.5px] font-medium tracking-[-0.012em] text-ink">
                            {job.role}{" "}
                            <span className="font-normal text-muted">
                              · {job.company}
                            </span>
                          </h3>
                        </div>
                        <span className="font-mono text-[11.5px] text-muted tabular-nums">
                          {job.period}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-muted">
                        {job.type} · {job.location}
                      </p>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="px-5 sm:px-6">
                    <ul className="list-disc space-y-2 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{parseBold(bullet)}</li>
                      ))}
                    </ul>

                    {job.stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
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

                    {related.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-dashed border-line pt-3 text-xs">
                        <span className="font-mono text-[11px] text-muted">
                          Related:
                        </span>
                        {related.map((project) => (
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
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </section>

        <section aria-labelledby="dossier-leadership-title" className="pt-6">
          <SectionHeading
            id="dossier-leadership-title"
            title="Leadership"
            count={leadershipExperience.length}
          />
          <Accordion type="multiple" className="w-full">
            {leadershipExperience.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="px-5 sm:px-6">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="m-0 text-[14.5px] font-medium tracking-[-0.012em] text-ink">
                        {item.role}
                      </h3>
                      <span className="font-mono text-[11.5px] text-muted tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-muted">
                      {item.organization}
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-5 sm:px-6">
                  <ul className="list-disc space-y-2 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{parseBold(bullet)}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section aria-labelledby="dossier-education-title" className="pt-6">
          <SectionHeading
            id="dossier-education-title"
            title="Education"
            count={education.length}
          />
          <div className="divide-y divide-line">
            {education.map((edu) => (
              <article key={edu.id} className="px-5 py-4 sm:px-6">
                <div className="flex items-start gap-3.5">
                  <GraduationCap
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-muted"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="m-0 text-[14.5px] font-medium text-ink">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-[11.5px] text-muted tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-muted">
                      {edu.school} · {edu.location} · {edu.honor}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13px] leading-[1.6] text-muted marker:text-line-strong">
                      {edu.bullets.map((b) => (
                        <li key={b}>{parseBold(b)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </TabsContent>

      {/* Projects Tab with Category Filter */}
      <TabsContent value="projects" className="mt-4">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-1.5 px-5 pb-4 sm:px-6"
        >
          {projectCategories.map((cat) => {
            const active = projectCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setProjectCategory(cat)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? "bg-ink font-medium text-paper"
                    : "tactile-surface text-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <SectionHeading
          id="dossier-projects-title"
          title={projectCategory === "All" ? "All projects" : projectCategory}
          count={filteredProjects.length}
        />

        <ul className="m-0 list-none divide-y divide-line p-0">
          {filteredProjects.map((project) => (
            <li key={project.id} className="px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="m-0 text-[15px] font-medium tracking-[-0.012em] text-ink">
                    {project.title}
                  </h3>
                  <Badge tone="muted" className="text-[10px]">
                    {project.category}
                  </Badge>
                </div>
                <span className="font-mono text-[11.5px] text-muted tabular-nums">
                  {project.period}
                </span>
              </div>

              <p className="mt-1 font-mono text-[11.5px] text-muted">
                {project.company}
              </p>

              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                {project.contributions.map((item) => (
                  <li key={item}>{parseBold(item)}</li>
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
                <div className="flex items-center gap-3 font-mono text-[11.5px]">
                  {project.isPrivate && (
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Lock size={11} aria-hidden="true" />
                      Confidential
                    </span>
                  )}
                  {isExternalUrl(project.link) && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {project.id === "manna-app" ? "Live app" : "Repository"}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </TabsContent>

      {/* Stack Tab */}
      <TabsContent value="stack" className="mt-4">
        <SectionHeading
          id="dossier-stack-title"
          title="Languages & tools"
          count={totalTools}
        />
        <dl className="m-0 p-0">
          {stackEntries.map(([category, items], idx) => (
            <div
              key={category}
              className={`grid grid-cols-1 gap-2.5 px-5 py-4 sm:grid-cols-[176px_minmax(0,1fr)] sm:items-center sm:gap-6 sm:px-6 ${
                idx > 0 ? "border-t border-line" : ""
              }`}
            >
              <dt className="m-0 font-mono text-[12px] text-muted">
                {category}
              </dt>
              <dd className="m-0 flex flex-wrap gap-1.5">
                {items.map((tool) => (
                  <span
                    key={tool}
                    className="tactile-surface inline-flex items-center rounded-[6px] px-2.5 py-0.5 text-[12.5px] text-ink-secondary"
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </TabsContent>

      {/* Credentials (Certifications + Awards) */}
      <TabsContent value="credentials" className="mt-4">
        <section aria-labelledby="dossier-certs-title">
          <SectionHeading
            id="dossier-certs-title"
            title="Certifications"
            count={certifications.length}
          />
          <ul className="m-0 list-none divide-y divide-line p-0">
            {certifications.map((cert) => (
              <li key={cert.id}>
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 px-5 py-4 text-inherit no-underline transition-colors hover:bg-soft/30 sm:px-6"
                  >
                    <span className="min-w-0">
                      <span className="block text-[14.5px] font-medium text-ink transition-colors group-hover:text-accent">
                        {cert.title}
                      </span>
                      <span className="mt-0.5 block text-[13px] text-muted">
                        {cert.issuer}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[11.5px] text-muted tabular-nums">
                      <span>{cert.period}</span>
                      <span
                        aria-hidden="true"
                        className="text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                    <div>
                      <p className="m-0 text-[14.5px] font-medium text-ink">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-[13px] text-muted">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="font-mono text-[11.5px] text-muted tabular-nums">
                      {cert.period}
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="dossier-awards-title" className="pt-6">
          <SectionHeading
            id="dossier-awards-title"
            title="Awards & recognition"
            count={awards.length}
          />
          <AwardsList />
        </section>

        <p className="m-0 border-t border-dashed border-line px-5 py-4 font-mono text-[11.5px] text-muted sm:px-6">
          Looking for the printable version?{" "}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            Open Résumé PDF ↗
          </a>
        </p>
      </TabsContent>
    </Tabs>
  );
}
