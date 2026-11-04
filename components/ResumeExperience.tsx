import Link from "next/link";
import { experience, leadershipExperience, projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function ResumeExperience() {
  return (
    <>
    <section aria-labelledby="professional-experience-heading">
      <h3 id="professional-experience-heading" className="experience-group-heading">Professional experience</h3>
      <div className="experience-summary">
      {experience.map((job) => {
        const relatedProjects = projects.filter((project) => project.company === job.company);
        return (
        <article key={job.id} id={job.id}>
          <div className="experience-entry-heading">
            <div>
              <h4><Link href={`/experiences#${job.id}`}>{job.company}</Link></h4>
              <p className="entry-subtitle">{job.role}</p>
            </div>
            <div className="experience-entry-meta">
              <p className="entry-period">{job.period}</p>
              <p className="entry-note">{job.type}</p>
              <p className="entry-note">{job.location}</p>
            </div>
          </div>
          <ul className="experience-bullets">{job.bullets.map((bullet) => <li key={bullet}>{parseBold(bullet)}</li>)}</ul>
          {job.stack.length > 0 && <p className="entry-stack">{job.stack.join(" · ")}</p>}
          {relatedProjects.length > 0 && (
            <div className="experience-projects">
              <span>Projects</span>
              <ul>
                {relatedProjects.map((project) => (
                  <li key={project.id}>
                    <Link href={`/projects#${project.id}`}>{project.title} <span aria-hidden="true">↗</span></Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
        );
      })}
      </div>
    </section>
    <section aria-labelledby="leadership-experience-heading" className="leadership-experience">
      <h3 id="leadership-experience-heading" className="experience-group-heading">Leadership experience</h3>
      <div className="experience-summary">
      {leadershipExperience.map((entry) => (
        <article key={entry.id} id={entry.id}>
          <div className="experience-entry-heading">
            <div>
              <h4>{entry.organization}</h4>
              <p className="entry-subtitle">{entry.role}</p>
            </div>
            <div className="experience-entry-meta">
              <p className="entry-period">{entry.period}</p>
            </div>
          </div>
          <ul className="experience-bullets">{entry.bullets.map((bullet) => <li key={bullet}>{parseBold(bullet)}</li>)}</ul>
        </article>
      ))}
      </div>
    </section>
    </>
  );
}
