import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import HeroWaveStage from "@/components/editorial/HeroWaveStage";
import ResumeExperience from "@/components/ResumeExperience";
import { experience, leadershipExperience } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experiences — Jeremiah Manalang",
  alternates: { canonical: "/experiences" },
  openGraph: { title: "Experiences — Jeremiah Manalang", url: "/experiences" },
};

export default function ExperiencesPage() {
  const totalRoles = experience.length + leadershipExperience.length;

  return (
    <PortfolioLayout>
      <div className="folio-enter">
        <HeroWaveStage />
        <header className="px-5 pb-6 pt-4 sm:px-6 sm:pb-7 sm:pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="m-0 font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.015em] text-ink sm:text-[38px]">
              Experience
            </h1>
            <span className="font-mono text-[11.5px] text-muted tabular-nums">
              {String(totalRoles).padStart(2, "0")} roles
            </span>
          </div>
          <p className="mt-2.5 max-w-[60ch] text-[14.5px] leading-[1.68] text-muted">
            Software engineering roles, internships, and student leadership
            across enterprise operations and university organizations.
          </p>
        </header>

        <ResumeExperience />
      </div>
    </PortfolioLayout>
  );
}
