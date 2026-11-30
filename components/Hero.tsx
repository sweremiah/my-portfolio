import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import ClientContributionHeatmap from "@/components/ClientContributionHeatmap";
import HeroWaveStage from "@/components/editorial/HeroWaveStage";
import PokeButton from "@/components/editorial/PokeButton";
import HeroActions from "@/components/editorial/HeroActions";
import SectionHeading from "@/components/editorial/SectionHeading";
import AwardsList from "@/components/editorial/AwardsList";
import ContactBlock from "@/components/editorial/ContactBlock";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import MotionReveal, { MotionEntrance } from "@/components/MotionReveal";
import { Badge } from "@/components/ui/badge";
import {
  awards,
  certifications,
  education,
  experience,
  profile,
  projects,
  selectedProjects,
  techStack,
  type Project,
} from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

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

      {/* 2. Experience + Education (First for HR clarity) */}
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

          <ol aria-label="Experience, newest first" className="m-0 list-none p-0">
            {experience.map((job, idx) => (
              <li
                key={job.id}
                className={idx > 0 ? "border-t border-line" : undefined}
              >
                <Link
                  href={`/experiences#${job.id}`}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5 gap-y-1 px-5 py-4 text-inherit no-underline transition-colors hover:bg-soft/30 sm:px-6"
                >
                  <span className="min-w-0">
                    <h3 className="m-0 flex flex-wrap items-center gap-2 text-[14.5px] font-medium leading-[1.4] tracking-[-0.012em] text-ink">
                      <CompanyLogo id={job.id} size={17} />
                      <span>
                        {job.role}{" "}
                        <span className="font-normal text-muted">
                          · {job.company}
                        </span>
                      </span>
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-muted">
                      {parseBold(job.bullets[0] ?? "")}
                    </p>
                  </span>
                  <span className="inline-flex items-center gap-2 whitespace-nowrap pt-0.5 text-right font-mono text-[11.5px] text-muted tabular-nums">
                    <span className="hidden sm:inline">{job.period}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block text-[13px] text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    >
                      ↗
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          {/* Flush Dashed Education Rows */}
          <div
            id="education"
            className="divide-y divide-line border-t border-dashed border-line scroll-mt-20"
          >
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex items-center gap-3.5 px-5 py-3.5 sm:px-6"
              >
                <GraduationCap
                  size={18}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="shrink-0 text-muted"
                />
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
          <div className="flex justify-center border-t border-dashed border-line px-5 py-4 sm:px-6">
            <Link
              href="/experiences"
              className="tactile-surface group inline-flex min-h-[38px] items-center gap-2 rounded-full px-5 text-[13px] font-medium text-ink no-underline transition-colors hover:border-line-strong"
            >
              <span>View full timeline</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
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

          <ul aria-label="Selected work" className="m-0 list-none p-0">
            {selectedProjects.map((project, idx) => {
              const logoId = getProjectLogoId(project);
              return (
                <li
                  key={project.id}
                  className={idx > 0 ? "border-t border-line" : undefined}
                >
                  <Link
                    href={`/projects#${project.id}`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5 gap-y-1 px-5 py-4 text-inherit no-underline transition-colors hover:bg-soft/30 sm:px-6"
                  >
                    <span className="min-w-0">
                      <h3 className="m-0 flex flex-wrap items-center gap-2 text-[14.5px] font-medium leading-[1.4] tracking-[-0.012em] text-ink">
                        {logoId && <CompanyLogo id={logoId} size={17} />}
                        <span>{project.title}</span>
                        <Badge tone="muted" className="text-[10px]">
                          {project.category}
                        </Badge>
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-muted">
                        {project.summary}
                      </p>
                    </span>

                    <span
                      aria-hidden="true"
                      className="inline-block pt-0.5 text-[13px] text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex justify-center border-t border-dashed border-line px-5 py-4 sm:px-6">
            <Link
              href="/projects"
              className="tactile-surface group inline-flex min-h-[38px] items-center gap-2 rounded-full px-5 text-[13px] font-medium text-ink no-underline transition-colors hover:border-line-strong"
            >
              <span>View all {projects.length} projects</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          </div>
        </section>
      </MotionReveal>

      {/* 4. Languages & Tools */}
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

      {/* 7. GitHub Activity */}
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

      {/* 8. Channels & Contact */}
      <MotionReveal>
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="pt-6 scroll-mt-16"
        >
          <SectionHeading id="contact-title" title="Channels" />
          <ContactBlock />
        </section>
      </MotionReveal>
    </div>
  );
}
