import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PortfolioLayout from "@/components/PortfolioLayout";
import ProjectList from "@/components/ProjectList";
import Footer from "@/components/Footer";
import { profile, projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Work — Jeremiah Manalang",
  description: "Enterprise systems, web applications, automation, and connected hardware projects by Jeremiah Manalang.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Work — Jeremiah Manalang", url: "/work" },
};

export default function WorkPage() {
  return (
    <PortfolioLayout landing>
      <div className="engineering-home work-index">
        <header className="work-index-header">
          <Link href="/" className="work-back"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</Link>
          <nav aria-label="Work navigation">
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
        </header>
        <section className="work-index-intro" aria-labelledby="work-title">
          <h1 id="work-title">Work</h1>
          <p>Enterprise systems, personal projects, and experiments.<br className="desktop-break" /> A closer look at what I build and how I contribute.</p>
        </section>
        <section aria-labelledby="project-list-heading" className="work-index-projects">
          <h2 id="project-list-heading" className="sr-only">All projects</h2>
          <ProjectList projects={projects} fullDetails />
        </section>
        <div className="work-index-end">
          <Link href="/" className="text-action"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</Link>
          <a className="text-action" href={`mailto:${profile.email}`}>Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <Footer />
      </div>
    </PortfolioLayout>
  );
}
