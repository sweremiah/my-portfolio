import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  ClipboardCheck,
  FileBarChart2,
  FolderKanban,
  HeartPulse,
  QrCode,
} from "lucide-react";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import { experience, projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

const projectIcons: Record<string, typeof FolderKanban> = {
  "health-benefits": HeartPulse,
  "sales-mobility-approval": ClipboardCheck,
  "inventory-count": Boxes,
  "count-tag-qr": QrCode,
  "comunion-new-report-generation": FileBarChart2,
};

const projectHoverColors: Record<string, string> = {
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
  return (
    <div>
      <section aria-label="Experience list">
        <div className="space-y-4">
          {experience.map((job) => {
            const relatedProjects = projects.filter(
              (project) => project.company === job.company
            );
            return (
              <article
                key={job.id}
                id={job.id}
                className="group/company scroll-mt-24 rounded-xl px-5 py-4 transition-colors hover:bg-soft/30 target:bg-soft/35 sm:px-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h3 className="m-0 flex min-w-0 items-center gap-2.5 text-[15px] leading-[1.4]">
                    <span className="flex w-5 shrink-0 items-center justify-center grayscale opacity-60 transition-[filter,opacity,transform] duration-300 ease-out group-hover/company:scale-110 group-hover/company:-rotate-3 group-hover/company:grayscale-0 group-hover/company:opacity-100">
                      <CompanyLogo id={job.id} size={18} />
                    </span>
                    <span className="truncate">
                      <Link
                        href={`/experiences#${job.id}`}
                        className={`font-semibold tracking-[-0.01em] text-ink no-underline transition-colors duration-200 ${
                          companyHoverColors[job.id] ?? ""
                        }`}
                      >
                        {job.company}
                      </Link>
                      <span
                        aria-hidden="true"
                        className="mx-1.5 font-normal text-muted/60"
                      >
                        ~
                      </span>
                      <span className="font-normal text-muted">{job.role}</span>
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
                    {relatedProjects.map((project) => {
                      const ProjectIcon =
                        projectIcons[project.id] ?? FolderKanban;
                      const hoverClass =
                        projectHoverColors[project.id] ??
                        "hover:bg-accent/15 hover:text-accent";
                      return (
                        <Link
                          key={project.id}
                          href={`/projects#${project.id}`}
                          className={`group inline-flex items-center gap-1.5 rounded-md bg-soft px-2.5 py-1 text-[12px] font-medium text-ink no-underline transition-colors ${hoverClass}`}
                        >
                          <ProjectIcon
                            size={13}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            className="shrink-0 text-muted transition-colors group-hover:text-current"
                          />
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
                        <span className="inline-flex grayscale opacity-60 transition-[filter,opacity] duration-300 ease-out group-hover/company:grayscale-0 group-hover/company:opacity-100">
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
