import type { Metadata } from "next";
import DetailLayout from "@/components/DetailLayout";
import HeroWaveStage from "@/components/editorial/HeroWaveStage";
import ExperienceSection from "@/components/ExperienceSection";
import ContentSection from "@/components/ContentSection";
import PortfolioEntry from "@/components/PortfolioEntry";
import { awards, education } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience — Jeremiah Manalang",
  description: "Work experience, education, and recognition of Jeremiah Manalang.",
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience — Jeremiah Manalang", url: "/experience" },
};

export default function ExperiencePage() {
  return (
    <DetailLayout activePath="/experience">
      <HeroWaveStage />
      <div className="px-4 pb-9 pt-4 sm:px-6 sm:pb-10 sm:pt-5">
        <h1 className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[28px]">
          Experience
        </h1>
        <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
          My background in enterprise software, process automation, and computer
          engineering.
        </p>
      </div>
      <div className="hatch-divider" aria-hidden="true" />
      <ExperienceSection full />
      <div className="hatch-divider" aria-hidden="true" />
      <ContentSection id="education" title="Education">
        <div className="grid gap-3.5">
          {education.map((school) => (
            <PortfolioEntry
              key={school.id}
              title={school.school}
              subtitle={school.degree}
              period={school.period}
            >
              <p className="font-mono text-xs text-muted">
                {school.location} · {school.honor}
              </p>
              <ul className="mt-3 space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-muted list-disc marker:text-line-strong">
                {school.bullets.map((bullet) => (
                  <li key={bullet}>{parseBold(bullet)}</li>
                ))}
              </ul>
            </PortfolioEntry>
          ))}
        </div>
      </ContentSection>
      <div className="hatch-divider" aria-hidden="true" />
      <ContentSection id="recognition" title="Recognition">
        <div className="grid gap-3.5">
          {awards.map((award) => (
            <PortfolioEntry
              key={award.id}
              title={award.title}
              subtitle={award.company}
              period={award.period}
            >
              <div className="space-y-2 text-[13.5px] leading-relaxed text-muted">
                {award.description.map((description) => (
                  <p key={description}>{parseBold(description)}</p>
                ))}
              </div>
            </PortfolioEntry>
          ))}
        </div>
      </ContentSection>
    </DetailLayout>
  );
}
