import ContentSection from "@/components/ContentSection";
import PortfolioEntry from "@/components/PortfolioEntry";
import { education } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function LandingEducation() {
  return (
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
  );
}
