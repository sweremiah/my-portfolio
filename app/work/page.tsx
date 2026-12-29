import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PortfolioLayout from "@/components/PortfolioLayout";
import ProjectList from "@/components/ProjectList";
import SectionHeading from "@/components/editorial/SectionHeading";
import { profile, projects } from "@/data/portfolio";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Work — Jeremiah Manalang",
  description:
    "Enterprise systems, web applications, automation, and connected hardware projects by Jeremiah Manalang.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Work — Jeremiah Manalang", url: "/work", images: [defaultOgImage] },
};

export default function WorkPage() {
  return (
    <PortfolioLayout>
      <div className="folio-enter" aria-labelledby="work-title">
        <header className="px-5 pb-6 pt-6 sm:px-6 sm:pt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1
              id="work-title"
              className="m-0 font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.015em] text-ink sm:text-[38px]"
            >
              Work
            </h1>
            <span className="font-mono text-[11.5px] text-muted tabular-nums">
              {String(projects.length).padStart(2, "0")} projects
            </span>
          </div>
          <p className="mt-2.5 max-w-[60ch] text-[14.5px] leading-[1.68] text-muted">
            Enterprise systems, personal projects, and experiments. A closer
            look at what I build and how I contribute.
          </p>
        </header>

        <SectionHeading
          id="work-archive-heading"
          title="Selected & enterprise systems"
          count={projects.length}
        />

        <ProjectList projects={projects} fullDetails />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-line px-5 py-4 font-mono text-[11.5px] text-muted sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to overview</span>
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            <span>Let’s talk</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </PortfolioLayout>
  );
}
