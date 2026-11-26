import { ArrowUpRight } from "lucide-react";
import ResumeProjects from "@/components/ResumeProjects";
import ResumeExperience from "@/components/ResumeExperience";
import ContentSection from "@/components/ContentSection";
import LandingAwards from "@/components/LandingAwards";
import LandingEducation from "@/components/LandingEducation";
import { certifications, profile } from "@/data/portfolio";
import CvDownload from "@/components/CvDownload";
import StackExplorer from "@/components/StackExplorer";

export default function Resume() {
  return (
    <div>
      {/* Summary */}
      <section
        id="summary"
        className="scroll-mt-28 px-4 py-9 sm:px-6 sm:py-10"
        aria-labelledby="summary-heading"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1
              id="summary-heading"
              className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[28px]"
            >
              Background & Résumé
            </h1>
            <p className="mt-1 font-mono text-xs text-muted">
              {profile.title} · {profile.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open résumé PDF (opens in a new tab)"
              className="inline-flex items-center gap-1 rounded-md bg-ink px-3 py-1.5 font-mono text-xs font-medium text-surface transition-opacity hover:opacity-90"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <CvDownload />
          </div>
        </div>

        <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted">
          I’m a systems developer and computer engineer based in Manila. I build
          enterprise applications and automate workflows at Wilcon Depot. My work
          spans full-stack development, integrations, automation, and embedded
          systems.
        </p>
      </section>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Stack */}
      <ContentSection id="stack" title="Tech stack">
        <StackExplorer />
      </ContentSection>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Projects */}
      <ContentSection id="projects" title="Projects">
        <ResumeProjects />
      </ContentSection>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Experience */}
      <ContentSection id="background-experience" title="Experience">
        <ResumeExperience />
      </ContentSection>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Education */}
      <LandingEducation />

      <div className="hatch-divider" aria-hidden="true" />

      {/* Certifications */}
      <ContentSection id="certifications" title="Certifications">
        {certifications.length > 0 ? (
          <div className="grid gap-3">
            {certifications.map((certification) => (
              <article
                key={certification.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface p-4"
              >
                <div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-ink">
                    {certification.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {certification.issuer} · {certification.period}
                  </p>
                </div>
                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${certification.title} credential (opens in a new tab)`}
                    className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-subtle/60 px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-line-strong hover:bg-surface-hover"
                  >
                    <span>Credential</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">Certification details coming soon.</p>
        )}
      </ContentSection>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Awards */}
      <ContentSection id="awards" title="Awards">
        <LandingAwards />
      </ContentSection>
    </div>
  );
}
