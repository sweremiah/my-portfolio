import ResumeProjects from "@/components/ResumeProjects";
import ResumeExperience from "@/components/ResumeExperience";
import ContentSection from "@/components/ContentSection";
import LandingAwards from "@/components/LandingAwards";
import LandingEducation from "@/components/LandingEducation";
import { certifications, profile, techStack } from "@/data/portfolio";
import CvDownload from "@/components/CvDownload";

export default function Resume() {
  return (
    <div className="resume">
      <section id="summary" className="resume-summary" aria-labelledby="summary-heading">
        <div className="resume-section-heading">
          <h2 id="summary-heading">Summary</h2>
          <div className="resume-downloads">
            <a className="resume-download" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open résumé PDF (opens in a new tab)">Resume ↗</a>
            <CvDownload />
          </div>
        </div>
        <p>
          I’m a systems developer and computer engineer based in Manila. I build
          enterprise applications and automate workflows at Wilcon Depot. My work spans full-stack development, integrations,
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
      <ContentSection id="projects" title="Projects">
        <ResumeProjects />
      </ContentSection>
      <ContentSection id="background-experience" title="Experience">
        <ResumeExperience />
      </ContentSection>
      <LandingEducation />
      <ContentSection id="certifications" title="Certifications">
        {certifications.length > 0 ? (
          <div className="experience-summary">
            {certifications.map((certification) => (
              <article key={certification.id}>
                <div className="entry-heading">
                  <h3>{certification.title}</h3>
                  <p className="entry-period">{certification.period}</p>
                </div>
                <p className="entry-subtitle">{certification.issuer}</p>
                {certification.credentialUrl && (
                  <a className="entry-content" href={certification.credentialUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${certification.title} credential (opens in a new tab)`}>
                    View credential ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : <p className="entry-note">Certification details coming soon.</p>}
      </ContentSection>
      <ContentSection id="awards" title="Awards">
        <LandingAwards />
      </ContentSection>
    </div>
  );
}
