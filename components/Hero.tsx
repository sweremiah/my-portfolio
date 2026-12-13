import Link from "next/link";
import { ArrowRight, Award, FolderKanban, Trophy } from "lucide-react";
import DeveloperRoomHero from "@/components/editorial/DeveloperRoomHero";
import HeroSocialButtons from "@/components/editorial/HeroSocialButtons";
import EducationSection from "@/components/editorial/EducationSection";
import ExperienceSection from "@/components/editorial/ExperienceSection";
import HoverSound from "@/components/editorial/HoverSound";
import LanguagesToolsList from "@/components/editorial/LanguagesToolsList";
import SectionHeading from "@/components/editorial/SectionHeading";
import AwardsList from "@/components/editorial/AwardsList";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import MotionReveal, { MotionEntrance } from "@/components/MotionReveal";
import {
  certifications,
  profile,
  selectedProjects,
  type Project,
} from "@/data/portfolio";

const brandHoverText: Record<string, string> = {
  wilcon: "group-hover:text-[#007F37] dark:group-hover:text-[#1CCE79]",
  "devcon-manila": "group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]",
  "aboitiz-foods": "group-hover:text-[#C8102E] dark:group-hover:text-[#F87171]",
  "schneider-electric":
    "group-hover:text-[#239B43] dark:group-hover:text-[#3DCD58]",
  "manna-app": "group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24]",
};

function getProjectLogoId(project: Project): string | null {
  if (project.id === "manna-app") return "manna-app";
  const company = project.company.toLowerCase();
  if (company.includes("wilcon")) return "wilcon";
  if (company.includes("devcon")) return "devcon-manila";
  if (company.includes("aboitiz")) return "aboitiz-foods";
  if (company.includes("schneider")) return "schneider-electric";
  return null;
}

export default function Hero() {
  return (
    <div className="folio-sheet bg-paper">
      {/* 1. Animated Developer Room Header + Masthead */}
      <div className="relative isolate">
        <DeveloperRoomHero>
          <MotionEntrance delay={0.05} y={10}>
            <div>
              <h1 className="m-0 font-name text-[38px] font-bold leading-[1.06] tracking-[-0.01em] text-ink sm:text-[44px]">
                {profile.name}
              </h1>
              <p className="mt-1 m-0 text-[13.5px] text-muted">
                {profile.title}
              </p>
            </div>
          </MotionEntrance>
        </DeveloperRoomHero>

        <header
          id="hero"
          className="relative z-10 scroll-mt-20 px-5 pb-6 pt-2 text-[15px] leading-[1.68] sm:px-6 sm:pb-7"
        >
          {/* Bio Paragraphs + Social Buttons */}
          <MotionEntrance delay={0.14} y={10}>
            <div
              id="about"
              className="w-full space-y-3.5 text-[14.5px] leading-[1.7] text-muted"
            >
              <p className="m-0 font-normal text-muted">
                Systems Developer based in{" "}
                <span className="font-medium text-ink">Manila</span>,
                engineering production software from architecture to deployment.
                At{" "}
                <span className="font-medium text-ink">Wilcon Depot, Inc.</span>
                , I design and ship enterprise systems supporting{" "}
                <span className="font-medium text-ink">
                  110+ retail branches
                </span>
                .
              </p>

              <p className="m-0 font-normal text-muted">
                On my free time, I basically just build for fun, from{" "}
                <a
                  href="https://my-manna-app.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 align-baseline font-medium text-ink no-underline transition-opacity hover:opacity-80"
                >
                  <span className="inline-flex translate-y-[2px]">
                    <CompanyLogo id="manna-app" size={15} />
                  </span>
                  <span>Bible tracker</span>
                </a>
                . I create systems that I personally would use for my daily use.
              </p>

              <p className="m-0 font-normal text-muted">
                Take a look at{" "}
                <a
                  href="#projects"
                  className="font-medium text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  what I&apos;ve built
                </a>
                ,{" "}
                <a
                  href="#experience"
                  className="font-medium text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  where I&apos;ve worked
                </a>
                , and{" "}
                <a
                  href="#education"
                  className="font-medium text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  what I&apos;ve studied
                </a>
                .
              </p>
            </div>

            <HeroSocialButtons />
          </MotionEntrance>
        </header>
      </div>

      {/* 2. Experience */}
      <MotionReveal>
        <section
          id="experience"
          aria-labelledby="experience-title"
          className="pt-4 scroll-mt-16"
        >
          <SectionHeading id="experience-title" title="Experience" />
          <ExperienceSection />
        </section>
      </MotionReveal>

      {/* 3. Selected Work */}
      <MotionReveal>
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="pt-9 scroll-mt-16"
        >
          <SectionHeading id="projects-title" title="Selected work" />

          <div className="px-5 sm:px-6">
            <ul
              aria-label="Selected work"
              className="m-0 list-none space-y-0.5 p-0"
            >
              {selectedProjects.map((project, idx) => {
                const logoId = getProjectLogoId(project);
                return (
                  <HoverSound key={project.id} kind="note" pitchOffset={3 + idx}>
                    <Link
                      href={`/projects#${project.id}`}
                      className="group -mx-2 flex items-center justify-between gap-4 rounded-md px-2 py-1.5 text-inherit no-underline transition-colors hover:bg-soft/45"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="flex w-5 shrink-0 items-center justify-center grayscale opacity-55 transition-[filter,opacity,transform] duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100">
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
                          <span
                            className={`font-semibold tracking-[-0.01em] text-ink transition-colors duration-200 ${
                              logoId ? (brandHoverText[logoId] ?? "") : ""
                            }`}
                          >
                            {project.title}
                          </span>
                          <span aria-hidden="true" className="mx-1.5 text-muted/60">
                            ~
                          </span>
                          <span className="font-normal text-muted transition-colors duration-200 group-hover:text-ink/80">
                            {project.summary}
                          </span>
                        </span>
                      </span>

                      <span
                        aria-label={`Technologies: ${project.stack.join(", ")}`}
                        className="flex shrink-0 items-center gap-2"
                      >
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            title={tech}
                            className="inline-flex items-center justify-center grayscale opacity-55 transition-[filter,opacity] duration-300 ease-out group-hover:grayscale-0 group-hover:opacity-100"
                          >
                            <TechIcon name={tech} size={15} />
                          </span>
                        ))}
                      </span>
                    </Link>
                  </HoverSound>
                );
              })}
            </ul>

            <div className="mt-2.5">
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

      {/* 4. Languages & Tools */}
      <MotionReveal>
        <section
          id="stack"
          aria-labelledby="stack-title"
          className="pt-9 scroll-mt-16"
        >
          <SectionHeading id="stack-title" title="Languages & tools" />
          <LanguagesToolsList />
        </section>
      </MotionReveal>

      {/* 5 & 6. Recognition + Certifications (Two Columns) */}
      <MotionReveal>
        <div className="px-5 pt-9 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-7">
            <section
              id="awards"
              aria-labelledby="awards-title"
              className="min-w-0 scroll-mt-16"
            >
              <h2
                id="awards-title"
                className="m-0 pb-2 text-[14px] font-normal tracking-[-0.01em] text-muted"
              >
                Recognition
              </h2>
              <AwardsList compact homepageOnly />

              <div className="mt-2.5">
                <Link
                  href="/college#college-awards-title"
                  className="group -mx-2 inline-flex items-center gap-2 rounded-md px-2 py-1 text-[13.5px] text-ink no-underline transition-colors hover:bg-soft/45"
                >
                  <span className="flex w-4 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
                    <Trophy size={14} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
                    See all awards
                  </span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </Link>
              </div>
            </section>

            <section
              id="certifications"
              aria-labelledby="certifications-title"
              className="min-w-0 scroll-mt-16"
            >
              <h2
                id="certifications-title"
                className="m-0 pb-2 text-[14px] font-normal tracking-[-0.01em] text-muted"
              >
                Certifications
              </h2>
              <ul
                aria-label="Certifications"
                className="m-0 list-none space-y-0.5 p-0"
              >
                {certifications
                  .filter((cert) => cert.homepage)
                  .slice(0, 3)
                  .map((cert) => {
                    const rowContent = (
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="flex w-4 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
                          <Award
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="truncate text-[13px] leading-[1.4]">
                          <span className="font-semibold tracking-[-0.01em] text-ink">
                            {cert.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className="mx-1 text-muted/60"
                          >
                            ~
                          </span>
                          <span className="font-normal text-muted">
                            {cert.issuer}
                          </span>
                        </span>
                      </span>
                    );

                    return (
                      <li key={cert.id}>
                        {cert.credentialUrl ? (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${cert.title} by ${cert.issuer}, opens credential in a new tab`}
                            className="group -mx-2 flex items-center rounded-md px-2 py-1.5 text-inherit no-underline transition-colors hover:bg-soft/45"
                          >
                            {rowContent}
                          </a>
                        ) : (
                          <div className="group -mx-2 flex items-center rounded-md px-2 py-1.5">
                            {rowContent}
                          </div>
                        )}
                      </li>
                    );
                  })}
              </ul>

              <div className="mt-2.5">
                <Link
                  href="/?tab=resume"
                  className="group -mx-2 inline-flex items-center gap-2 rounded-md px-2 py-1 text-[13.5px] text-ink no-underline transition-colors hover:bg-soft/45"
                >
                  <span className="flex w-4 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
                    <Award size={14} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
                    See all certs
                  </span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </MotionReveal>
      {/* 7. Education */}
      <MotionReveal>
        <section
          id="education"
          aria-labelledby="education-title"
          className="pt-9 scroll-mt-16"
        >
          <SectionHeading id="education-title" title="Education" />
          <EducationSection />
        </section>
      </MotionReveal>
    </div>
  );
}
