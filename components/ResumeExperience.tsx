"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatedBoxesIcon,
  AnimatedClipboardCheckIcon,
  AnimatedFileBarChartIcon,
  AnimatedFolderKanbanIcon,
  AnimatedHeartPulseIcon,
  AnimatedQrCodeIcon,
  AnimatedWorkflowIcon,
} from "@/components/editorial/AnimatedIcons";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import { useSound } from "@/components/SoundProvider";
import { experience, projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

type AnimatedProjectIconComponent = (props: {
  active?: boolean;
  size?: number;
}) => React.JSX.Element;

const projectIcons: Record<string, AnimatedProjectIconComponent> = {
  "excel-mapping-module": AnimatedWorkflowIcon,
  "health-benefits": AnimatedHeartPulseIcon,
  "sales-mobility-approval": AnimatedClipboardCheckIcon,
  "inventory-count": AnimatedBoxesIcon,
  "count-tag-qr": AnimatedQrCodeIcon,
  "comunion-new-report-generation": AnimatedFileBarChartIcon,
};

const projectHoverColors: Record<string, string> = {
  "excel-mapping-module":
    "hover:bg-teal-500/15 hover:text-teal-700 dark:hover:text-teal-400",
  "health-benefits":
    "hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400",
  "sales-mobility-approval":
    "hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-400",
  "inventory-count":
    "hover:bg-amber-500/15 hover:text-amber-700 dark:hover:text-amber-400",
  "count-tag-qr":
    "hover:bg-violet-500/15 hover:text-violet-700 dark:hover:text-violet-400",
  "comunion-new-report-generation":
    "hover:bg-sky-500/15 hover:text-sky-700 dark:hover:text-sky-400",
};

const companyHoverColors: Record<string, string> = {
  wilcon:
    "group-hover/company:text-[#007F37] dark:group-hover/company:text-[#1CCE79]",
  "devcon-manila":
    "group-hover/company:text-[#7C3AED] dark:group-hover/company:text-[#A78BFA]",
  "aboitiz-foods":
    "group-hover/company:text-[#C8102E] dark:group-hover/company:text-[#F87171]",
  "schneider-electric":
    "group-hover/company:text-[#239B43] dark:group-hover/company:text-[#3DCD58]",
};

export default function ResumeExperience() {
  const [hoveredCompanyId, setHoveredCompanyId] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const { play } = useSound();

  return (
    <div>
      <section aria-label="Experience list">
        <div className="space-y-4">
          {experience.map((job, idx) => {
            const relatedProjects = projects.filter(
              (project) => project.company === job.company
            );
            const isCompanyHovered = hoveredCompanyId === job.id;

            return (
              <article
                key={job.id}
                id={job.id}
                onMouseEnter={() => {
                  setHoveredCompanyId(job.id);
                  play("note", idx);
                }}
                onMouseLeave={() =>
                  setHoveredCompanyId((current) =>
                    current === job.id ? null : current
                  )
                }
                className="group/company scroll-mt-24 rounded-xl px-5 py-4 transition-colors hover:bg-soft/30 target:bg-soft/35 sm:px-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h3 className="m-0 flex min-w-0 items-center gap-2.5 text-[15px] leading-[1.4]">
                    <span className="mt-0.5 flex w-5 shrink-0 items-center justify-center grayscale-0 opacity-100 transition-[filter,opacity,transform] duration-300 ease-out group-hover/company:scale-110 group-hover/company:-rotate-3 sm:mt-0 sm:grayscale sm:opacity-60 sm:group-hover/company:grayscale-0 sm:group-hover/company:opacity-100">
                      <CompanyLogo id={job.id} size={18} />
                    </span>
                    <span className="min-w-0 sm:truncate">
                      <Link
                        href={`/experiences#${job.id}`}
                        onClick={() => play("click")}
                        className={`relative inline-block pb-[2px] font-semibold tracking-[-0.01em] text-ink no-underline transition-colors duration-200 ${
                          isCompanyHovered ? "drawn-underline-open" : ""
                        } ${companyHoverColors[job.id] ?? ""}`}
                      >
                        {job.company}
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
                      </Link>
                      <span
                        aria-hidden="true"
                        className="mx-1.5 font-normal text-muted/60"
                      >
                        ~
                      </span>
                      <span className="font-normal text-muted transition-colors duration-200 group-hover/company:text-ink/80">
                        {job.role}
                      </span>
                    </span>
                  </h3>
                  <span className="shrink-0 whitespace-nowrap text-[12.5px] text-muted tabular-nums">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-3 list-disc space-y-1.5 pl-9 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{parseBold(bullet)}</li>
                  ))}
                </ul>

                {relatedProjects.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 pl-[30px] text-[12.5px]">
                    <span className="text-muted">Projects:</span>
                    {relatedProjects.map((project, projectIdx) => {
                      const ProjectIcon =
                        projectIcons[project.id] ?? AnimatedFolderKanbanIcon;
                      const hoverClass =
                        projectHoverColors[project.id] ??
                        "hover:bg-accent/15 hover:text-accent";
                      const isProjectHovered = hoveredProjectId === project.id;

                      return (
                        <Link
                          key={project.id}
                          href={`/projects#${project.id}`}
                          onMouseEnter={() => {
                            setHoveredProjectId(project.id);
                            play("tick", (projectIdx % 6) * 0.7);
                          }}
                          onMouseLeave={() =>
                            setHoveredProjectId((current) =>
                              current === project.id ? null : current
                            )
                          }
                          onFocus={() => setHoveredProjectId(project.id)}
                          onBlur={() =>
                            setHoveredProjectId((current) =>
                              current === project.id ? null : current
                            )
                          }
                          onClick={() => play("click")}
                          className={`group inline-flex items-center gap-1.5 rounded-md bg-soft px-2.5 py-1 text-[12px] font-medium text-ink no-underline transition-colors ${hoverClass}`}
                        >
                          <span className="inline-flex shrink-0 items-center justify-center text-muted transition-colors group-hover:text-current">
                            <ProjectIcon active={isProjectHovered} size={13} />
                          </span>
                          <span>{project.title}</span>
                          <ArrowUpRight
                            size={12}
                            aria-hidden="true"
                            className="text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-current"
                          />
                        </Link>
                      );
                    })}
                  </div>
                )}

                {job.stack.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5 pl-[30px]">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-md bg-soft/75 px-2.5 py-1 text-[12px] text-ink-secondary"
                      >
                        <span className="inline-flex grayscale-0 opacity-100 transition-[filter,opacity] duration-300 ease-out sm:grayscale sm:opacity-60 sm:group-hover/company:grayscale-0 sm:group-hover/company:opacity-100">
                          <TechIcon name={tech} size={13} />
                        </span>
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
