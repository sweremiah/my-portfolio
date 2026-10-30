import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import GitHubActivity from "@/components/GitHubActivity";
import ProjectList from "@/components/ProjectList";
import Footer from "@/components/Footer";
// import BlogList from "@/components/BlogList";
import { experience, profile, projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

const selectedProjects = ["sales-mobility-approval", "keynergy", "manna-app"]
  .map((id) => projects.find((project) => project.id === id)!);

export default function Hero() {
  return (
    <div className="engineering-home">
      <section className="engineering-hero" aria-labelledby="hero-heading">
        <p className="eyebrow">{profile.location}</p>
        <h1 id="hero-heading">Software that makes<br className="desktop-break" /> everyday work simpler.</h1>
        <p className="hero-description">
          I’m Jeremiah, a systems developer and computer engineer. I build enterprise
          applications, automate workflows, and connect software with hardware.
        </p>
        <p className="hero-current">
          Currently at <Link href="/experiences#wilcon">Wilcon Depot</Link> and{" "}
          <Link href="/experiences#devcon-manila">DEVCON Manila</Link>.
        </p>
        <div className="hero-actions">
          <a className="portfolio-button primary" href="#selected-projects">View selected work <ArrowDown size={16} aria-hidden="true" /></a>
          <a className="text-action" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="engineering-section" id="selected-projects" aria-labelledby="selected-heading">
        <div className="section-heading">
          <h2 id="selected-heading">Selected work</h2>
          <Link href="/projects">All projects <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <ProjectList projects={selectedProjects} />
      </section>

      <section className="engineering-section" id="experience" aria-labelledby="work-heading">
        <div className="section-heading">
          <h2 id="work-heading">Experience</h2>
          <Link href="/experiences">All experiences <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <div className="work-history experience-timeline">
          {experience.map((job) => {
            const relatedProjects = projects.filter(project => project.company === job.company);
            return (
            <article key={job.id} data-current={job.period.includes("Present")}>
              <p className="work-period">{job.period}{job.period.includes("Present") && <span className="current-role">Current</span>}</p>
              <div>
                <h3><Link href={`/experiences#${job.id}`}>{job.company}</Link></h3>
                <p>{job.role}</p>
                <p className="experience-highlight">{parseBold(job.bullets[0])}</p>
                {relatedProjects.length > 0 && (
                  <nav className="experience-projects" aria-label={`Projects at ${job.company}`}>
                    <span>Related projects</span>
                    <ul>{relatedProjects.map(project => (
                      <li key={project.id}><Link href={`/projects#${project.id}`}>{project.title} <span aria-hidden="true">↗</span></Link></li>
                    ))}</ul>
                  </nav>
                )}
              </div>
              <Link className="work-story" href={`/experiences#${job.id}`} aria-label={`Read about my work at ${job.company}`}><ArrowUpRight size={18} aria-hidden="true" /></Link>
            </article>
            );
          })}
        </div>
      </section>

      <section className="engineering-section about-section" id="about" aria-labelledby="about-heading">
        <h2 id="about-heading">A little about me</h2>
        <div className="about-copy">
          <p>{profile.about}</p>
          <p>I’m curious about AI models and the cloud, and I enjoy exploring how they can fit into practical software. My work spans enterprise workflows, full-stack applications, automation, and embedded systems.</p>
          <Link href="/?tab=resume">View my full background and skills <span aria-hidden="true">↗</span></Link>
          <details className="activity-disclosure">
            <summary>What I’m building lately</summary>
            <GitHubActivity />
          </details>
        </div>
      </section>

      {/* <BlogList /> */}

      <section id="contact" className="contact-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Let’s build something useful.</h2>
        <p>For opportunities, collaborations, or a conversation about software.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={20} aria-hidden="true" /></a>
        <div className="contact-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
