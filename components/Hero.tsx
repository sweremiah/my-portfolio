import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, FolderKanban } from "lucide-react";
import HeroWaveStage from "@/components/editorial/HeroWaveStage";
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
  awards,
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
    <div className="folio-sheet bg-white dark:bg-black">
      {/* 1. Profile Banner + Overlapping Avatar + Masthead */}
      <div className="relative isolate">
        <HeroWaveStage />

        <header
          id="hero"
          className="relative z-10 scroll-mt-20 px-5 pb-6 text-[15px] leading-[1.68] sm:px-6 sm:pb-7"
        >
          {/* Overlapping Circular Profile Photo */}
          <MotionEntrance delay={0.03} y={8}>
            <div className="-mt-12 sm:-mt-14">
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
            </div>
          </MotionEntrance>

          {/* Identity + Role */}
          <MotionEntrance delay={0.09} y={10}>
            <div className="mt-4">
              <h1 className="m-0 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[28px]">
                Hi, I&apos;m
                <span className="ml-1.5 font-serif text-[30px] font-normal italic tracking-[-0.01em] sm:text-[36px]">
                  {profile.name}
                </span>
              </h1>
              <p className="mt-1 m-0 text-[13.5px] text-muted">
                {profile.title}
              </p>
            </div>
          </MotionEntrance>

          {/* Bio Paragraphs + Social Buttons */}
          <MotionEntrance delay={0.14} y={10}>
            <div
              id="about"
              className="mt-4 w-full space-y-3 text-[14.5px] leading-[1.68] text-muted"
            >
              <p className="m-0 font-normal text-muted">
                Building enterprise web applications,{" "}
                <span className="font-medium text-ink">Infor M3 ERP</span>{" "}
                integrations, and full-stack software supporting{" "}
                <span className="font-medium text-ink">
                  110+ retail branches
                </span>
                .
              </p>
              <p className="m-0 font-normal text-muted">
                At{" "}
                <span className="font-medium text-ink">Wilcon Depot, Inc.</span>
                , I develop internal systems for inventory counting, role-based
                sales approvals, and health benefits processing. Outside of
                work, I contribute as a Frontend Developer at{" "}
                <span className="font-medium text-ink">DEVCON Manila</span>.
              </p>
              <p className="m-0 font-normal text-muted">
                I work across{" "}
                <span className="font-medium text-ink">Laravel</span>,{" "}
                <span className="font-medium text-ink">Vue.js</span>,{" "}
                <span className="font-medium text-ink">Next.js</span>, and{" "}
                <span className="font-medium text-ink">TypeScript</span>, and
                enjoy building embedded hardware and computer vision prototypes
                when stepping outside enterprise software.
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
                        <span className="flex w-5 shrink-0 items-center justify-center transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3">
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

      {/* 4. Education */}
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

      {/* 5. Languages & Tools */}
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

      {/* 5. Recognition / Awards (Text-only) */}
      <MotionReveal>
        <section
          id="awards"
          aria-labelledby="awards-title"
          className="pt-8 scroll-mt-16"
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
          className="pt-9 scroll-mt-16"
        >
          <SectionHeading id="certifications-title" title="Certifications" />
          <div className="px-5 sm:px-6">
            <ul
              aria-label="Certifications"
              className="m-0 list-none space-y-0.5 p-0"
            >
              {certifications.map((cert) => {
                const year = cert.period.match(/\d{4}/)?.[0] ?? cert.period;
                const rowContent = (
                  <>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="flex w-5 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
                        <Award
                          size={15}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="truncate text-[14px] leading-[1.4]">
                        <span className="font-semibold tracking-[-0.01em] text-ink">
                          {cert.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className="mx-1.5 text-muted/60"
                        >
                          ~
                        </span>
                        <span className="font-normal text-muted">
                          {cert.issuer}
                        </span>
                      </span>
                    </span>

                    <span className="shrink-0 whitespace-nowrap text-right text-[12.5px] text-muted tabular-nums">
                      {year}
                    </span>
                  </>
                );

                return (
                  <li key={cert.id}>
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${cert.title} by ${cert.issuer} (${year}), opens credential in a new tab`}
                        className="group -mx-2 flex items-center justify-between gap-4 rounded-md px-2 py-1.5 text-inherit no-underline transition-colors hover:bg-soft/45"
                      >
                        {rowContent}
                      </a>
                    ) : (
                      <div className="group -mx-2 flex items-center justify-between gap-4 rounded-md px-2 py-1.5">
                        {rowContent}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </MotionReveal>
    </div>
  );
}
