import Link from "next/link";
import ContentSection from "@/components/ContentSection";
import LandingAwards from "@/components/LandingAwards";
import { experience, profile, projects, techStack } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function Resume() {
  return (
    <div className="resume">
      <section className="resume-summary" aria-labelledby="summary-heading">
        <div className="resume-section-heading">
          <h2 id="summary-heading">Summary</h2>
          <a className="resume-download" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Download résumé PDF (opens in a new tab)">PDF ↗</a>
        </div>
        <p>
          I’m a systems developer and computer engineer based in Manila. I build
          enterprise applications and automate workflows at Wilcon Depot, and lead
          UI/UX and workflow design for Built in Manila as a frontend developer at
          DEVCON Manila. My work spans full-stack development, integrations,
          automation, and embedded systems.
        </p>
      </section>
      <ContentSection id="stack" title="Stack">
        <dl className="resume-stack">
          {Object.entries(techStack).map(([category, technologies]) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>{technologies.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </ContentSection>
      <ContentSection id="experience" title="Experience">
        <div className="experience-summary">
          {experience.map((job) => (
            <article key={job.id}>
              <div className="entry-heading">
                <h3><Link href={`/companies/${job.id}?from=resume`}>{job.company}</Link></h3>
                <p className="entry-period">{job.period}</p>
              </div>
              <p className="entry-subtitle">{job.role}</p>
              <p className="entry-note">{job.type} · {job.location}</p>
              <ul className="experience-bullets">
                {job.bullets.map((bullet) => <li key={bullet}>{parseBold(bullet)}</li>)}
              </ul>
              {job.stack.length > 0 && <p className="entry-stack">{job.stack.join(" · ")}</p>}
            </article>
          ))}
        </div>
      </ContentSection>
      <ContentSection id="projects" title="Projects">
        <div className="experience-summary project-notes">
          {projects.map((project) => (
            <article key={project.id}>
              <div className="entry-heading">
                <h3><Link href={`/work/${project.id === "sales-mobility-approval" ? "sales-mobility" : project.id}?from=resume`}>{project.title}</Link></h3>
                <p className="entry-period">{project.period}</p>
              </div>
              <p className="entry-subtitle">{project.company} · {project.category}</p>
              <ul className="experience-bullets">
                {[project.summary, project.contribution, project.result,
                  ...(project.caseStudy ? Object.values(project.caseStudy) : []),
                ].map((bullet) => <li key={bullet}>{parseBold(bullet)}</li>)}
              </ul>
              <p className="entry-stack">{project.stack.join(" · ")}</p>
              {project.link && <a className="entry-content" href={project.link} target="_blank" rel="noopener noreferrer">View project ↗</a>}
            </article>
          ))}
        </div>
      </ContentSection>
      <ContentSection id="awards" title="Awards">
        <LandingAwards />
      </ContentSection>
    </div>
  );
}
