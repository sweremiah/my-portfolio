import Link from "next/link";
import { projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function ResumeProjects() {
  return (
    <div className="experience-summary project-notes">
      {projects.map((project) => (
        <article key={project.id} id={project.id}>
          <div className="entry-heading">
            <h3><Link href={`/projects#${project.id}`}>{project.title}</Link></h3>
            <p className="entry-period">{project.period}</p>
          </div>
          <p className="entry-subtitle">{project.company} · {project.category}</p>
          <ul className="experience-bullets">
            {project.contributions.map((bullet) => <li key={bullet}>{parseBold(bullet)}</li>)}
          </ul>
          <p className="entry-stack">{project.stack.join(" · ")}</p>
          {project.id === "manna-app" && <Link className="entry-content project-screenshot-link" href="/work/manna-app">View screenshot ↗</Link>}
          {project.link && <a className="entry-content" href={project.link} target="_blank" rel="noopener noreferrer">View project ↗</a>}
        </article>
      ))}
    </div>
  );
}
