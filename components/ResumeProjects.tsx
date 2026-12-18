"use client";

import { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import {
  AnimatedCpuIcon,
  AnimatedFolderKanbanIcon,
  AnimatedWorkflowIcon,
} from "@/components/editorial/AnimatedIcons";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import { useSound } from "@/components/SoundProvider";
import { projects, type Project } from "@/data/portfolio";
import { isExternalUrl, parseBold } from "@/lib/utils";

const projectHoverColors: Record<string, string> = {
  "excel-mapping":
    "group-hover/project:text-[#1D6F42] dark:group-hover/project:text-[#33A867]",
  koetts:
    "group-hover/project:text-[#059669] dark:group-hover/project:text-[#34D399]",
  "manna-app":
    "group-hover/project:text-[#B45309] dark:group-hover/project:text-[#FBBF24]",
  wilcon:
    "group-hover/project:text-[#007F37] dark:group-hover/project:text-[#1CCE79]",
  adu: "group-hover/project:text-[#0038A8] dark:group-hover/project:text-[#60A5FA]",
  "bright-walk":
    "group-hover/project:text-[#D97706] dark:group-hover/project:text-[#FBBF24]",
  "mpl-data-automation":
    "group-hover/project:text-[#EA4B71] dark:group-hover/project:text-[#FB7185]",
};

function getProjectLogoId(project: Project): string | null {
  if (project.id === "excel-mapping") return "excel-mapping";
  if (project.id === "koetts") return "koetts";
  if (project.id === "manna-app") return "manna-app";
  const company = project.company.toLowerCase();
  if (company.includes("wilcon")) return "wilcon";
  if (company.includes("adamson")) return "adu";
  if (company.includes("devcon")) return "devcon-manila";
  if (company.includes("aboitiz")) return "aboitiz-foods";
  if (company.includes("schneider")) return "schneider-electric";
  return null;
}

function getProjectHoverColor(project: Project): string {
  if (projectHoverColors[project.id]) return projectHoverColors[project.id];
  const logoId = getProjectLogoId(project);
  if (logoId && projectHoverColors[logoId]) return projectHoverColors[logoId];
  return "group-hover/project:text-ink";
}

function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function extractYear(period: string): string {
  const years = Array.from(new Set(period.match(/\b\d{4}\b/g) ?? []));
  return years.length > 0 ? years.join(" – ") : period;
}

function ProjectLogo({
  project,
  active,
}: {
  project: Project;
  active: boolean;
}) {
  const logoId = getProjectLogoId(project);
  if (logoId) {
    return <CompanyLogo id={logoId} size={18} />;
  }
  if (project.id === "bright-walk") {
    return <AnimatedCpuIcon active={active} size={16} />;
  }
  if (project.id === "mpl-data-automation") {
    return <AnimatedWorkflowIcon active={active} size={16} />;
  }
  return <AnimatedFolderKanbanIcon active={active} size={16} />;
}

export default function ResumeProjects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { play } = useSound();

  return (
    <section aria-label="Projects list">
      <div className="space-y-4">
        {projects.map((project, idx) => {
          const isHovered = hoveredId === project.id;
          const hoverColor = getProjectHoverColor(project);
          const hasExternalLink =
            !project.isPrivate && isExternalUrl(project.link);
          const titleClassName = `relative inline-block pb-[2px] font-semibold tracking-[-0.01em] text-ink no-underline transition-colors duration-200 ${
            isHovered ? "drawn-underline-open" : ""
          } ${hoverColor}`;
          const titleUnderline = (
            <svg
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[1px] left-0 h-[6px] w-full overflow-visible"
            >
              <path
                d="M2 6.5 C 34 2.5, 68 8.2, 104 4.8 C 138 1.8, 168 7.2, 198 4.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                className="drawn-underline-path"
              />
            </svg>
          );

          return (
            <article
              key={project.id}
              id={project.id}
              onMouseEnter={() => {
                setHoveredId(project.id);
                play("note", idx);
              }}
              onMouseLeave={() =>
                setHoveredId((current) =>
                  current === project.id ? null : current
                )
              }
              className="group/project scroll-mt-24 rounded-xl px-5 py-4 transition-colors hover:bg-soft/30 target:bg-soft/35 sm:px-6"
            >
              {/* Top row: Logo + Title ~ Summary (left) | Year (right) */}
              <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-x-4">
                <h3 className="m-0 flex w-full min-w-0 flex-1 items-start gap-2.5 text-[15px] leading-[1.4] sm:w-auto sm:items-center">
                  <span
                    className={`mt-0.5 flex w-5 shrink-0 items-center justify-center text-muted grayscale-0 opacity-100 transition-[filter,opacity,transform,color] duration-300 ease-out group-hover/project:scale-110 group-hover/project:-rotate-3 sm:mt-0 sm:grayscale sm:opacity-60 sm:group-hover/project:grayscale-0 sm:group-hover/project:opacity-100 ${hoverColor}`}
                  >
                    <ProjectLogo project={project} active={isHovered} />
                  </span>
                  <span className="min-w-0 sm:truncate">
                    {hasExternalLink ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("click")}
                        className={`cursor-pointer ${titleClassName}`}
                      >
                        {project.title}
                        {titleUnderline}
                      </a>
                    ) : (
                      <span className={titleClassName}>
                        {project.title}
                        {titleUnderline}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="mx-1.5 hidden font-normal text-muted/60 sm:inline"
                    >
                      ~
                    </span>
                    <span className="block font-normal text-muted transition-colors duration-200 group-hover/project:text-ink/80 sm:inline">
                      {project.summary}
                    </span>
                  </span>
                </h3>

                <span className="shrink-0 pl-[30px] font-mono text-[12px] text-muted tabular-nums sm:pl-0 sm:text-[12.5px]">
                  {extractYear(project.period)}
                </span>
              </div>

              {/* Contributions */}
              <ul className="mt-3 list-disc space-y-1.5 pl-9 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                {project.contributions.map((bullet) => (
                  <li key={bullet}>{parseBold(bullet)}</li>
                ))}
              </ul>

              {/* Bottom row: Languages & Tools (left) | URL Link / Company property (right) */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pl-[30px] text-[12.5px]">
                <span
                  role="list"
                  aria-label={`Technologies: ${project.stack.join(", ")}`}
                  className="flex shrink-0 flex-wrap items-center gap-2"
                >
                  {project.stack.map((tech, techIdx) => (
                    <span
                      key={tech}
                      role="listitem"
                      title={tech}
                      style={{ animationDelay: `${techIdx * 55}ms` }}
                      className="stack-wave-icon inline-flex items-center justify-center grayscale-0 opacity-100 transition-[filter,opacity] duration-300 ease-out sm:grayscale sm:opacity-55 sm:group-hover/project:grayscale-0 sm:group-hover/project:opacity-100"
                    >
                      <TechIcon name={tech} size={15} />
                    </span>
                  ))}
                </span>

                <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px]">
                  {project.isPrivate ? (
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Lock size={11} aria-hidden="true" />
                      Company property
                    </span>
                  ) : (
                    hasExternalLink && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play("click")}
                        className="inline-flex min-h-[36px] max-w-[260px] items-center gap-1 truncate py-1 font-medium text-muted no-underline transition-colors hover:text-ink active:text-ink sm:min-h-0 sm:py-0"
                      >
                        <span className="truncate underline decoration-line underline-offset-4">
                          {formatDisplayUrl(project.link)}
                        </span>
                        <ArrowUpRight
                          size={12}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                      </a>
                    )
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
