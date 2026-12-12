import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, FolderKanban, MapPin } from "lucide-react";
import ClientContributionHeatmap from "@/components/ClientContributionHeatmap";
import HeroWaveStage from "@/components/editorial/HeroWaveStage";
import PokeButton from "@/components/editorial/PokeButton";
import HeroActions from "@/components/editorial/HeroActions";
import SectionHeading from "@/components/editorial/SectionHeading";
import AwardsList from "@/components/editorial/AwardsList";
import SocialsGrid from "@/components/editorial/SocialsGrid";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import MotionReveal, { MotionEntrance } from "@/components/MotionReveal";
import {
  awards,
  certifications,
  education,
  experience,
  profile,
  selectedProjects,
  techStack,
  type Project,
} from "@/data/portfolio";

const MONTHS: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function parseMonthYear(raw: string): { year: number; month: number } | null {
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "present" || cleaned === "ongoing") {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }
  const match = cleaned.match(/^([a-z]+)\s+(\d{4})$/);
  if (!match) return null;
  const month = MONTHS[match[1]];
  const year = Number(match[2]);
  if (month === undefined || Number.isNaN(year)) return null;
  return { year, month };
}

function formatDuration(period: string): string {
  const parts = period.split(/\s*[–-]\s*/).map((part) => part.trim());
  const start = parseMonthYear(parts[0] ?? "");
  if (!start) return period.toLowerCase();

  const endRaw = parts[1];
  const end = endRaw ? parseMonthYear(endRaw) : start;
  if (!end) return period.toLowerCase();

  const totalMonths =
    (end.year - start.year) * 12 + (end.month - start.month) + 1;

  if (totalMonths <= 0) {
    return endRaw && /present|ongoing/i.test(endRaw) ? "ongoing" : "1 mo";
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) return `${years} yr ${months} mo`;
  if (years > 0) return `${years} yr`;
  return `${months} mo`;
}

function formatWorkType(type: string): string {
  const primary = type.split("·")[0]?.trim() ?? type.trim();
  return primary.toLowerCase().replace(/-/g, " ");
}

const featuredExperience = experience.slice(0, 3);

function getProjectLogoId(project: Project): string | null {
  if (project.id === "manna-app") return "manna-app";
  const company = project.company.toLowerCase();
  if (company.includes("wilcon")) return "wilcon";
  if (company.includes("devcon")) return "devcon-manila";
  if (company.includes("aboitiz")) return "aboitiz-foods";
  if (company.includes("schneider")) return "schneider-electric";
  return null;
}

const stackEntries = Object.entries(techStack);
const totalTools = stackEntries.reduce((sum, [, items]) => sum + items.length, 0);

export default function Hero() {
  return (
    <div className="folio-sheet bg-white dark:bg-black">
      {/* 1. Profile Banner + Overlapping Avatar + Masthead */}
      <div className="relative isolate">
        <HeroWaveStage />

        <header
          id="hero"
          className="relative z-10 scroll-mt-20 px-5 pb-6 text-[15px] leading-[1.68] sm:px-6 sm:pb-7"
        >
          {/* Overlapping Circular Profile Photo + Right-Aligned Action Cluster */}
          <MotionEntrance delay={0.03} y={8}>
            <div className="-mt-12 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 sm:-mt-14">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white bg-soft shadow-md dark:border-black sm:h-28 sm:w-28">
                <Image
                  src="/images/jeremiah-manalang.png"
                  alt={profile.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 96px, 112px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pb-1">
                <HeroActions />
                <PokeButton />
              </div>
            </div>
          </MotionEntrance>

          {/* Identity + Location + Impact Tagline */}
          <MotionEntrance delay={0.09} y={10}>
            <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <h1 className="m-0 text-[15px] font-semibold tracking-[-0.015em] text-ink">
                {profile.name}
              </h1>
              <span aria-hidden="true" className="text-muted/60">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-[15px] font-normal text-muted">
                <MapPin size={14} aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </div>
          </MotionEntrance>

          <MotionEntrance delay={0.14} y={10}>
            <div
              id="about"
              className="mt-2 max-w-[65ch] text-[15px] leading-[1.68] text-muted"
            >
              <p className="m-0 font-normal text-muted">{profile.tagline}</p>
            </div>
          </MotionEntrance>
        </header>
      </div>

      {/* 2. Experience */}
      <MotionReveal>
        <section
          id="experience"
          aria-labelledby="experience-title"
          className="pt-2 scroll-mt-16"
        >
          <SectionHeading
            id="experience-title"
            title="Experience"
            count={experience.length}
          />

          <div className="px-5 py-3.5 sm:px-6 sm:py-4">
            <ol aria-label="Experience, newest first" className="m-0 list-none space-y-1 p-0">
              {featuredExperience.map((job) => (
                <li key={job.id}>
                  <Link
                    href={`/experiences#${job.id}`}
                    className="group -mx-2 flex items-center justify-between gap-4 rounded-md px-2 py-1.5 text-inherit no-underline transition-colors hover:bg-soft/45"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="flex w-5 shrink-0 items-center justify-center">
                        <CompanyLogo id={job.id} size={18} />
                      </span>
                      <span className="truncate text-[14px] leading-[1.4]">
                        <span className="font-semibold tracking-[-0.01em] text-ink">
                          {job.company}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-muted/60">
                          ~
                        </span>
                        <span className="font-normal text-muted">{job.role}</span>
                      </span>
                    </span>

                    <span className="shrink-0 whitespace-nowrap text-right text-[12.5px] text-muted tabular-nums">
                      {formatWorkType(job.type)} · {formatDuration(job.period)}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-3 pt-0.5">
              <Link
                href="/experiences"
                className="group -mx-2 inline-flex items-center gap-2.5 rounded-md px-2 py-1 text-[14px] text-ink no-underline transition-colors hover:bg-soft/45"
              >
                <span className="flex w-5 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
                  <Briefcase size={15} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
                  See all experience
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </Link>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* 3. Selected Work */}
      <MotionReveal>
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading
            id="projects-title"
            title="Selected work"
            count={selectedProjects.length}
          />

          <div className="px-5 py-3.5 sm:px-6 sm:py-4">
            <ul aria-label="Selected work" className="m-0 list-none space-y-1 p-0">
              {selectedProjects.map((project) => {
                const logoId = getProjectLogoId(project);
                return (
                  <li key={project.id}>
                    <Link
                      href={`/projects#${project.id}`}
                      className="group -mx-2 flex items-center justify-between gap-4 rounded-md px-2 py-1.5 text-inherit no-underline transition-colors hover:bg-soft/45"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="flex w-5 shrink-0 items-center justify-center">
                          {logoId ? (
                            <CompanyLogo id={logoId} size={18} />
                          ) : (
                            <FolderKanban
                              size={15}
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="text-muted"
                            />
                          )}
                        </span>
                        <span className="truncate text-[14px] leading-[1.4]">
                          <span className="font-semibold tracking-[-0.01em] text-ink">
                            {project.title}
                          </span>
                          <span aria-hidden="true" className="mx-1.5 text-muted/60">
                            ~
                          </span>
                          <span className="font-normal text-muted">
                            {project.summary}
                          </span>
                        </span>
                      </span>

                      <span className="shrink-0 whitespace-nowrap text-right text-[12.5px] text-muted tabular-nums">
                        {project.category.toLowerCase()} ·{" "}
                        {formatDuration(project.period)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 pt-0.5">
              <Link
                href="/projects"
                className="group -mx-2 inline-flex items-center gap-2.5 rounded-md px-2 py-1 text-[14px] text-ink no-underline transition-colors hover:bg-soft/45"
              >
                <span className="flex w-5 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
                  <FolderKanban size={15} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
                  See all work
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </Link>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* 4. Education */}
      <MotionReveal>
        <section
          id="education"
          aria-labelledby="education-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading
            id="education-title"
            title="Education"
            count={education.length}
          />

          <div className="divide-y divide-line">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex items-center gap-3.5 px-5 py-3.5 sm:px-6"
              >
                <CompanyLogo id={edu.id} size={22} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <p className="m-0 text-[14px] font-medium leading-[1.4] text-ink">
                      {edu.school}
                    </p>
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-[1.5] text-muted">
                    {edu.degree} · {edu.honor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* 4. Socials */}
      <MotionReveal>
        <section
          id="socials"
          aria-labelledby="socials-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading id="socials-title" title="Socials" count={4} />
          <SocialsGrid />
        </section>
      </MotionReveal>

      {/* 5. GitHub Activity */}
      <MotionReveal>
        <section
          id="contributions"
          aria-labelledby="contributions-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading
            id="contributions-title"
            title="GitHub activity"
            action={
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] text-muted transition-colors hover:text-accent"
              >
                @theJeremiahManalang ↗
              </a>
            }
          />
          <div className="px-5 py-5 sm:px-6">
            <ClientContributionHeatmap />
          </div>
        </section>
      </MotionReveal>

      {/* 6. Languages & Tools */}
      <MotionReveal>
        <section
          id="stack"
          aria-labelledby="stack-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading
            id="stack-title"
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
                      className="tactile-surface group inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[12.5px] text-ink-secondary transition-transform duration-150 hover:-translate-y-[1px] hover:text-ink"
                    >
                      <TechIcon name={tool} size={13} />
                      <span>{tool}</span>
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </MotionReveal>

      {/* 5. Recognition / Awards (Text-only) */}
      <MotionReveal>
        <section
          id="awards"
          aria-labelledby="awards-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading
            id="awards-title"
            title="Recognition"
            count={awards.length}
          />
          <AwardsList />
        </section>
      </MotionReveal>

      {/* 6. Certifications */}
      <MotionReveal>
        <section
          id="certifications"
          aria-labelledby="certifications-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading
            id="certifications-title"
            title="Certifications"
            count={certifications.length}
          />
          <ul aria-label="Certifications" className="m-0 list-none p-0">
            {certifications.map((cert, idx) => (
              <li
                key={cert.id}
                className={idx > 0 ? "border-t border-line" : undefined}
              >
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${cert.title} by ${cert.issuer}, opens credential in a new tab`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 px-5 py-4 text-inherit no-underline transition-colors hover:bg-soft/30 sm:px-6"
                  >
                    <span className="min-w-0">
                      <span className="block text-[14.5px] font-medium leading-[1.4] tracking-[-0.012em] text-ink">
                        {cert.title}
                      </span>
                      <span className="mt-0.5 block text-[13px] text-muted">
                        {cert.issuer}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-2 whitespace-nowrap text-right font-mono text-[11.5px] text-muted tabular-nums">
                      <span>{cert.period}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block text-[13px] text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </span>
                  </a>
                ) : (
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 px-5 py-4 sm:px-6">
                    <div className="min-w-0">
                      <p className="m-0 text-[14.5px] font-medium text-ink">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-[13px] text-muted">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="whitespace-nowrap font-mono text-[11.5px] text-muted tabular-nums">
                      {cert.period}
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </MotionReveal>
    </div>
  );
}
