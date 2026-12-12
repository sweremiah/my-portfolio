import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import HeroWaveStage from "@/components/editorial/HeroWaveStage";
import ResumeProjects from "@/components/ResumeProjects";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects — Jeremiah Manalang",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects — Jeremiah Manalang", url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PortfolioLayout>
      <div className="folio-enter">
        <HeroWaveStage />
        <header className="border-b border-dashed border-line px-5 pb-6 pt-4 sm:px-6 sm:pb-7 sm:pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="m-0 font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.015em] text-ink sm:text-[38px]">
              Projects
            </h1>
            <span className="font-mono text-[11.5px] text-muted tabular-nums">
              {String(projects.length).padStart(2, "0")} total
            </span>
          </div>
          <p className="mt-2.5 max-w-[60ch] text-[14.5px] leading-[1.68] text-muted">
            What I built, and the problem it solved
          </p>
        </header>

        <ResumeProjects filterable />
      </div>
    </PortfolioLayout>
  );
}
