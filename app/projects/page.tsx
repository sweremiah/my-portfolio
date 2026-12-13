import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import DeveloperRoomHero from "@/components/editorial/DeveloperRoomHero";
import ResumeProjects from "@/components/ResumeProjects";

export const metadata: Metadata = {
  title: "Projects — Jeremiah Manalang",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects — Jeremiah Manalang", url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PortfolioLayout>
      <div className="folio-enter">
        <DeveloperRoomHero variant="workbench">
          <div>
            <h1 className="m-0 font-name text-[38px] font-bold leading-[1.06] tracking-[-0.01em] text-ink sm:text-[44px]">
              Selected Work
            </h1>
            <p className="mt-1 m-0 text-[13.5px] text-muted">
              Enterprise, web &amp; embedded builds
            </p>
          </div>
        </DeveloperRoomHero>

        <header className="px-5 pb-6 pt-2 sm:px-6 sm:pb-7">
          <p className="m-0 text-[14.5px] leading-[1.68] text-muted">
            What I built, and the problem it solved.
          </p>
        </header>

        <ResumeProjects filterable />
      </div>
    </PortfolioLayout>
  );
}
