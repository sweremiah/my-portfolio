"use client";

import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects, type Project } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import ImageModal from "@/components/ImageModal";

const categories: Array<"All" | Project["category"]> = [
  "All",
  "Enterprise",
  "Full Stack",
  "IoT",
  "AI / Computer Vision",
  "Automation",
];

function ProjectCards({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-3.5">
      {items.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="card-surface scroll-mt-28 rounded-lg p-4 target:border-ink sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-ink">
                  <Link
                    href={`/projects#${project.id}`}
                    className="hover:underline underline-offset-4"
                  >
                    {project.title}
                  </Link>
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

          <ul className="mt-3 space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-muted list-disc marker:text-line-strong">
            {project.contributions.map((bullet) => (
              <li key={bullet}>{parseBold(bullet)}</li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} tone="muted">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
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
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-ink hover:underline underline-offset-4"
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
    return <ProjectCards items={projects} />;
  }

  return (
    <Tabs defaultValue="All" className="w-full">
      <TabsList aria-label="Filter projects by category" className="mb-4 w-full justify-start">
        {categories.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          return (
            <TabsTrigger key={category} value={category}>
              <span>{category}</span>
              <span className="opacity-60 tabular-nums">{count}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>

      {categories.map((category) => {
        const items =
          category === "All"
            ? projects
            : projects.filter((p) => p.category === category);
        return (
          <TabsContent key={category} value={category}>
            <ProjectCards items={items} />
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
