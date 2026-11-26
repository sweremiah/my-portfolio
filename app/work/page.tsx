import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PortfolioLayout from "@/components/PortfolioLayout";
import ProjectList from "@/components/ProjectList";
import { profile, projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Work — Jeremiah Manalang",
  description:
    "Enterprise systems, web applications, automation, and connected hardware projects by Jeremiah Manalang.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Work — Jeremiah Manalang", url: "/work" },
};

export default function WorkPage() {
  return (
    <PortfolioLayout>
      <section className="px-4 py-9 sm:px-6 sm:py-10" aria-labelledby="work-title">
        <div className="mb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1
              id="work-title"
              className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[28px]"
            >
              Work
            </h1>
            <span className="font-mono text-xs text-muted tabular-nums">
              {projects.length} projects
            </span>
          </div>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
            Enterprise systems, personal projects, and experiments. A closer
            look at what I build and how I contribute.
          </p>
        </div>

        <ProjectList projects={projects} fullDetails />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-muted">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1 transition-colors hover:text-ink"
          >
            <span>Let’s talk</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </section>
    </PortfolioLayout>
  );
}
