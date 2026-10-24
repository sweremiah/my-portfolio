import ContentSection from "@/components/ContentSection";
import PortfolioEntry from "@/components/PortfolioEntry";
import { projects } from "@/data/portfolio";

export default function ProjectsSection({ full = false }: { full?: boolean }) {
  const featuredIds = ["sales-mobility-approval", "manna-app", "bright-walk"];
  const visibleProjects = full
    ? projects
    : projects.filter((project) => featuredIds.includes(project.id));

  return (
    <ContentSection
      id="work"
      title={full ? "All projects" : "Selected work"}
      moreHref={full ? undefined : "/work"}
      moreLabel="View all projects"
    >
      <div className="entry-list">
        {visibleProjects.map((project) => (
          <PortfolioEntry
            key={project.id}
            id={project.id}
            title={project.title}
            subtitle={full ? `${project.company} · ${project.category}` : undefined}
            period={full ? project.period : undefined}
            href={`/work/${project.id === "sales-mobility-approval" ? "sales-mobility" : project.id}`}
            stack={project.stack}
          >
            <p>{project.summary}</p>
            {full && (
              <>
                <p><strong>My contribution:</strong> {project.contribution}</p>
                <p><strong>Result:</strong> {project.result}</p>
                {project.caseStudy && (
                  <dl className="case-study">
                    {Object.entries(project.caseStudy).map(([label, description]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{description}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </>
            )}
            {project.isPrivate && (
              <p className="entry-note">Company project · Source code is confidential.</p>
            )}
          </PortfolioEntry>
        ))}
      </div>
    </ContentSection>
  );
}
