import ContentSection from "@/components/ContentSection";
import PortfolioEntry from "@/components/PortfolioEntry";
import { education } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function LandingEducation() {
  return (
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
  );
}
