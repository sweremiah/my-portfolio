import type { Metadata } from "next";
import DetailLayout from "@/components/DetailLayout";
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
      <div className="page-intro">
        <h1>Experience</h1>
        <p>My background in enterprise software, process automation, and computer engineering.</p>
      </div>
      <ExperienceSection full />
      <ContentSection id="education" title="Education">
        <div className="entry-list">
          {education.map((school) => (
            <PortfolioEntry
              key={school.id}
              title={school.school}
              subtitle={school.degree}
              period={school.period}
            >
              <p className="entry-note">{school.location} · {school.honor}</p>
              <ul className="experience-bullets">
                {school.bullets.map((bullet) => (
                  <li key={bullet}>{parseBold(bullet)}</li>
                ))}
              </ul>
            </PortfolioEntry>
          ))}
        </div>
      </ContentSection>
      <ContentSection id="recognition" title="Recognition">
        <div className="entry-list">
          {awards.map((award) => (
            <PortfolioEntry
              key={award.id}
              title={award.title}
              subtitle={award.company}
              period={award.period}
            >
              {award.description.map((description) => (
                <p key={description}>{parseBold(description)}</p>
              ))}
            </PortfolioEntry>
          ))}
        </div>
      </ContentSection>
    </DetailLayout>
  );
}
