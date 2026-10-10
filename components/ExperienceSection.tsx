import ContentSection from "@/components/ContentSection";
import PortfolioEntry from "@/components/PortfolioEntry";
import { experience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function ExperienceSection({ full = false }: { full?: boolean }) {
  return (
    <ContentSection
      id="experience"
      title={full ? "Career history" : "Experience"}
      moreHref={full ? undefined : "/experience"}
      moreLabel="More about my experience"
    >
      <div className="entry-list">
        {experience.map((job) => (
          <PortfolioEntry
            key={job.id}
            title={job.company}
            href={`/companies/${job.id}`}
            subtitle={job.role}
            period={job.period}
            stack={full ? job.stack : undefined}
          >
            {full ? (
              <>
                <p className="entry-note">{job.type} · {job.location}</p>
                <ul className="experience-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{parseBold(bullet)}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p>{parseBold(job.bullets[0])}</p>
            )}
          </PortfolioEntry>
        ))}
      </div>
    </ContentSection>
  );
}
