import type { Metadata } from "next";
import Link from "next/link";
import PortfolioLayout from "@/components/PortfolioLayout";
import Footer from "@/components/Footer";
import ResumeExperience from "@/components/ResumeExperience";

export const metadata: Metadata = {
  title: "Experiences — Jeremiah Manalang",
  alternates: { canonical: "/experiences" },
  openGraph: { title: "Experiences — Jeremiah Manalang", url: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <PortfolioLayout landing>
      <div className="resume-index">
        <header className="work-index-header">
          <Link href="/" className="work-back">← Back to portfolio</Link>
          <nav aria-label="Portfolio navigation">
            <Link href="/projects">Projects</Link>
            <Link href="/?tab=resume">Background</Link>
          </nav>
        </header>
        <div className="page-intro"><h1>Experiences</h1></div>
        <div className="resume"><ResumeExperience /></div>
        <Footer />
      </div>
    </PortfolioLayout>
  );
}
