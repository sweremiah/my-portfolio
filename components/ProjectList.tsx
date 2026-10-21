import ProjectArchitecture from "@/components/ProjectArchitecture";
import type { Project } from "@/data/portfolio";

export default function ProjectList({ projects, fullDetails = false }: {
  projects: Project[];
  fullDetails?: boolean;
}) {
  return (
    <div className="selected-projects">
      {projects.map((project) => (
        <article className="selected-project" key={project.id} id={fullDetails ? project.id : undefined}>
          <div className="project-meta">
            <p className="eyebrow">{project.category}</p>
            <h3>{fullDetails ? project.title : <a href={`/work#${project.id}`}>{project.title}</a>}</h3>
            <p>{project.company}</p>
            <p>{project.period}</p>
          </div>
          <div className="project-copy">
            <p className="project-summary">{project.summary}</p>
            <dl className="project-facts">
              <div><dt>My role</dt><dd>{project.contribution}</dd></div>
              <div><dt>Outcome</dt><dd>{project.result}</dd></div>
            </dl>
            {fullDetails && project.caseStudy && (
              <dl className="project-facts project-case-study">
                {Object.entries(project.caseStudy).map(([label, description]) => (
                  <div key={label}><dt>{label.charAt(0).toUpperCase() + label.slice(1)}</dt><dd>{description}</dd></div>
                ))}
              </dl>
            )}
            <p className="project-stack">{project.stack.join(" · ")}</p>
            {fullDetails && project.isPrivate && <p className="project-private">Company project · Source code is confidential.</p>}
            {project.link && (
              <div className="project-links">
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.id === "manna-app" ? "Live app" : "Repository"} <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
            {fullDetails && project.id === "sales-mobility-approval" && (
              <details className="project-walkthrough">
                <summary>Explore the inventory workflow</summary>
                <ProjectArchitecture />
              </details>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
