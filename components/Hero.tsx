import Link from "next/link";
import { FolderKanban } from "lucide-react";
import { SeeAllLink } from "@/components/editorial/AnimatedIcons";
import DeveloperRoomHero from "@/components/editorial/DeveloperRoomHero";
import BioSocialLine from "@/components/editorial/BioSocialLine";
import CertificationsList from "@/components/editorial/CertificationsList";
import EducationSection from "@/components/editorial/EducationSection";
import ExperienceSection, {
  ExperienceJumpLink,
} from "@/components/editorial/ExperienceSection";
import HoverSound from "@/components/editorial/HoverSound";
import LanguagesToolsList from "@/components/editorial/LanguagesToolsList";
import { ExcelMappingInstallNote } from "@/components/editorial/MarginNote";
import SectionHeading from "@/components/editorial/SectionHeading";
import AwardsList from "@/components/editorial/AwardsList";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import MotionReveal, { MotionEntrance } from "@/components/MotionReveal";
import {
  getProductionYears,
  profile,
  selectedProjects,
  type Project,
} from "@/data/portfolio";
import { isExternalUrl } from "@/lib/utils";

const brandHoverText: Record<string, string> = {
  wilcon: "group-hover:text-[#007F37] dark:group-hover:text-[#1CCE79]",
  "devcon-manila": "group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]",
  "aboitiz-foods": "group-hover:text-[#C8102E] dark:group-hover:text-[#F87171]",
  "schneider-electric":
    "group-hover:text-[#239B43] dark:group-hover:text-[#3DCD58]",
  "manna-app": "group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24]",
  "excel-mapping": "group-hover:text-[#1D6F42] dark:group-hover:text-[#33A867]",
  koetts: "group-hover:text-[#059669] dark:group-hover:text-[#34D399]",
};

function getProjectLogoId(project: Project): string | null {
  if (project.id === "manna-app") return "manna-app";
  if (project.id === "excel-mapping") return "excel-mapping";
  if (project.id === "koetts") return "koetts";
  const company = project.company.toLowerCase();
  if (company.includes("wilcon")) return "wilcon";
  if (company.includes("devcon")) return "devcon-manila";
  if (company.includes("aboitiz")) return "aboitiz-foods";
  if (company.includes("schneider")) return "schneider-electric";
  return null;
}

export default function Hero() {
  const productionYears = getProductionYears();

  return (
    <div className="folio-sheet bg-paper">
      {/* 1. Animated Developer Room Header + Masthead */}
      <div className="relative isolate">
        <DeveloperRoomHero>
          <MotionEntrance delay={0.05} y={10}>
            <div>
              <h1 className="m-0 font-name text-[38px] font-bold leading-[1.03] tracking-[-0.01em] text-ink sm:text-[46px]">
                {profile.name}
              </h1>
              <p className="mt-1.5 m-0 max-w-[34ch] text-[13.5px] leading-[1.45] text-muted">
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
                Systems Developer based in Manila with{" "}
                <span className="font-medium text-ink">
                  {productionYears}+ years in production
                </span>
                , engineering software from architecture to deployment. At{" "}
                <ExperienceJumpLink
                  experienceId="wilcon"
                  className="group inline-flex cursor-pointer items-center gap-1.5 pb-[2px] align-baseline font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-[#007F37] dark:hover:text-[#1CCE79] sm:no-underline"
                >
                  <span className="inline-flex translate-y-[2px]">
                    <CompanyLogo id="wilcon" size={15} />
                  </span>
                  <span className="relative inline-block">
                    Wilcon Depot, Inc.
                    <svg
                      viewBox="0 0 200 10"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[2px] left-0 h-[6px] w-full overflow-visible"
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
                  </span>
                </ExperienceJumpLink>
                , I design and ship enterprise systems supporting{" "}
                <span className="font-medium text-ink">
                  110+ retail branches
                </span>
                .
              </p>

              <BioSocialLine />
            </div>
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
                const hasExternalLink =
                  !project.isPrivate && isExternalUrl(project.link);
                const rowClassName =
                  "group -mx-2 flex flex-col items-start gap-1.5 rounded-md px-2 py-2 text-inherit no-underline transition-colors hover:bg-soft/45 active:bg-soft/65 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-1.5";
                const rowInner = (
                  <>
                    <span className="flex w-full min-w-0 items-start gap-2.5 sm:w-auto sm:items-center">
                      <span className="mt-0.5 flex w-5 shrink-0 items-center justify-center transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3 sm:mt-0">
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
                      <span className="min-w-0 flex-1 text-[14px] leading-[1.4] sm:truncate">
                        <span
                          className={`relative inline-block pb-[2px] font-semibold tracking-[-0.01em] text-ink transition-colors duration-200 ${
                            logoId ? (brandHoverText[logoId] ?? "") : ""
                          }`}
                        >
                          {project.title}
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
                        </span>
                        <span
                          aria-hidden="true"
                          className="mx-1.5 hidden text-muted/60 sm:inline"
                        >
                          ~
                        </span>
                        <span className="block font-normal text-muted transition-colors duration-200 group-hover:text-ink/80 sm:inline">
                          {project.summary}
                        </span>
                      </span>
                    </span>

                    <span
                      role="list"
                      aria-label={`Technologies: ${project.stack.join(", ")}`}
                      className="flex shrink-0 items-center gap-2 pl-[30px] sm:pl-0"
                    >
                      {project.stack.map((tech, techIdx) => (
                        <span
                          key={tech}
                          role="listitem"
                          title={tech}
                          style={{ animationDelay: `${techIdx * 55}ms` }}
                          className="stack-wave-icon inline-flex items-center justify-center grayscale-0 opacity-100 transition-[filter,opacity] duration-300 ease-out sm:grayscale sm:opacity-55 sm:group-hover:grayscale-0 sm:group-hover:opacity-100"
                        >
                          <TechIcon name={tech} size={15} />
                        </span>
                      ))}
                    </span>
                  </>
                );

                return (
                  <HoverSound
                    key={project.id}
                    kind="note"
                    pitchOffset={3 + idx}
                    className="relative"
                  >
                    {project.id === "excel-mapping" && (
                      <ExcelMappingInstallNote />
                    )}
                    {hasExternalLink ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={rowClassName}
                      >
                        {rowInner}
                      </a>
                    ) : (
                      <Link
                        href={`/projects#${project.id}`}
                        className={rowClassName}
                      >
                        {rowInner}
                      </Link>
                    )}
                  </HoverSound>
                );
              })}
            </ul>

            <div className="mt-2.5">
              <SeeAllLink
                href="/projects"
                icon="folder-kanban"
                label="See all work"
              />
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
              <AwardsList compact homepageOnly expandable />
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
              <CertificationsList expandable />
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
