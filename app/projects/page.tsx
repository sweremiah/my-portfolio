import type { Metadata } from "next";
import Link from "next/link";
import PortfolioLayout from "@/components/PortfolioLayout";
import Footer from "@/components/Footer";
import ResumeProjects from "@/components/ResumeProjects";

export const metadata: Metadata = {
  title: "Projects — Jeremiah Manalang",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects — Jeremiah Manalang", url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PortfolioLayout landing>
      <div className="resume-index">
        <header className="work-index-header">
          <Link href="/" className="work-back">← Back to portfolio</Link>
          <nav aria-label="Portfolio navigation">
            <Link href="/experiences">Experiences</Link>
            <Link href="/?tab=resume">Background</Link>
          </nav>
        </header>
        <div className="page-intro"><h1>Projects</h1></div>
        <div className="resume"><ResumeProjects /></div>
        <Footer />
      </div>
    </PortfolioLayout>
  );
}
