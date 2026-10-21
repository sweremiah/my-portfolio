import Link from "next/link";
import ProjectBullets from "@/components/ProjectBullets";
import { projects } from "@/data/portfolio";
import type { LandingTab } from "@/lib/landingTabs";

export default function LandingProjects({ from = "resume" }: { from?: LandingTab }) {
  return (
    <section className="project-notes" aria-labelledby="projects-heading">
      {/* <h2 id="projects-heading">Projects</h2> */}
      <div className="experience-summary">
        {projects.map((project) => (
          <article key={project.id}>
            <h3><Link href={`/work/${project.id === "sales-mobility-approval" ? "sales-mobility" : project.id}?from=${from}`}>{project.title}</Link></h3>
            <ProjectBullets
              title={project.title}
              bullets={[
                project.summary,
                project.contribution,
                project.result,
                ...(project.caseStudy ? Object.values(project.caseStudy) : []),
              ]}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
