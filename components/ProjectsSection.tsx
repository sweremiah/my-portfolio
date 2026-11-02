import ContentSection from "@/components/ContentSection";
import PortfolioEntry from "@/components/PortfolioEntry";
import { projects, selectedProjects } from "@/data/portfolio";

export default function ProjectsSection({ full = false }: { full?: boolean }) {
  const visibleProjects = full
    ? projects
    : selectedProjects;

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
            {full ? (
              <ul className="experience-bullets">
                {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
              </ul>
            ) : (
              <>
                <p>{project.summary}</p>
                <p><strong>My contribution:</strong> {project.contribution}</p>
                <p><strong>Result:</strong> {project.result}</p>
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
