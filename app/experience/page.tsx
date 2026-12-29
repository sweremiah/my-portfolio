import type { Metadata } from "next";
import DetailLayout from "@/components/DetailLayout";
import DeveloperRoomHero from "@/components/editorial/DeveloperRoomHero";
import ExperienceSection from "@/components/ExperienceSection";
import ContentSection from "@/components/ContentSection";
import PortfolioEntry from "@/components/PortfolioEntry";
import { awards, education } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Experience — Jeremiah Manalang",
  description: "Work experience, education, and recognition of Jeremiah Manalang.",
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience — Jeremiah Manalang", url: "/experience", images: [defaultOgImage] },
};

export default function ExperiencePage() {
  return (
    <DetailLayout activePath="/experience">
      <DeveloperRoomHero variant="office">
        <div>
          <h1 className="m-0 font-name text-[38px] font-bold leading-[1.06] tracking-[-0.01em] text-ink sm:text-[44px]">
            Experience
          </h1>
          <p className="mt-1 m-0 text-[13.5px] text-muted">
            Enterprise software &amp; engineering
          </p>
        </div>
      </DeveloperRoomHero>
      <div className="px-4 pb-6 pt-2 sm:px-6 sm:pb-7">
        <p className="m-0 text-sm leading-relaxed text-muted">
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
