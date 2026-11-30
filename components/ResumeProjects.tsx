"use client";

import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionHeading from "@/components/editorial/SectionHeading";
import { projects, type Project } from "@/data/portfolio";
import { isExternalUrl, parseBold } from "@/lib/utils";
import ImageModal from "@/components/ImageModal";

const categories: Array<"All" | Project["category"]> = [
  "All",
  "Enterprise",
  "Full Stack",
  "IoT",
  "AI / Computer Vision",
  "Automation",
];

function ProjectRows({ items }: { items: Project[] }) {
  return (
    <div className="divide-y divide-line">
      {items.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="scroll-mt-24 px-5 py-5 transition-colors hover:bg-soft/20 target:bg-soft/35 sm:px-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="m-0 text-[15.5px] font-medium tracking-[-0.015em] text-ink">
                  <Link
                    href={`/projects#${project.id}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title}
                  </Link>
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
            {project.contributions.map((bullet) => (
              <li key={bullet}>{parseBold(bullet)}</li>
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

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11.5px]">
              {project.isPrivate && (
                <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                  <Lock size={11} aria-hidden="true" />
                  Confidential
                </span>
              )}
              {project.id === "manna-app" && (
                <ImageModal
                  src="/images/projects/manna.png"
                  title="Manna reading tracker showing a reading streak, overall progress, and currently reading books"
                  label="Screenshot"
                />
              )}
              {isExternalUrl(project.link) && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {project.id === "manna-app" ? "Live app" : "View project"}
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

export default function ResumeProjects({
  filterable = false,
}: {
  filterable?: boolean;
}) {
  if (!filterable) {
    return <ProjectRows items={projects} />;
  }

  return (
    <Tabs defaultValue="All" className="w-full">
      <div className="px-5 py-4 sm:px-6">
        <TabsList
          aria-label="Filter projects by category"
          className="w-full justify-start"
        >
          {categories.map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category === category).length;
            return (
              <TabsTrigger key={category} value={category}>
                <span>{category}</span>
                <span className="font-mono text-[10.5px] opacity-65 tabular-nums">
                  {count}
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>

      {categories.map((category) => {
        const items =
          category === "All"
            ? projects
            : projects.filter((p) => p.category === category);
        const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        return (
          <TabsContent key={category} value={category} className="mt-0">
            <SectionHeading
              id={`projects-heading-${slug}`}
              title={category === "All" ? "Project archive" : category}
              count={items.length}
            />
            <ProjectRows items={items} />
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
