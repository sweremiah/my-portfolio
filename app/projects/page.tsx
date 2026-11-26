import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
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
      <section className="px-4 py-9 sm:px-6 sm:py-10">
        <div className="mb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[28px]">
              Projects
            </h1>
            <span className="font-mono text-xs text-muted tabular-nums">
              {projects.length} total
            </span>
          </div>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
            Enterprise systems, full-stack web apps, automations, computer
            vision, and connected hardware builds.
          </p>
        </div>

        <ResumeProjects filterable />
      </section>
    </PortfolioLayout>
  );
}
