"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import DetailSidebar from "@/components/DetailSidebar";
import ReadingProgress from "@/components/ReadingProgress";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { parseLandingTab, landingTabHref, tabLabels } from "@/lib/landingTabs";

type DetailViewProps = {
  activePath: string;
  articleNavigation?: boolean;
  children: ReactNode;
};

export default function DetailView({ activePath, articleNavigation, children }: DetailViewProps) {
  const searchParams = useSearchParams();
  const stories = searchParams.get("view") === "stories";
  const returnTab = parseLandingTab(searchParams.get("from"));
  const backHref = landingTabHref(returnTab);

  return (
    <div className={stories ? "detail-layout stories-layout" : "detail-layout"}>
      {stories && <ReadingProgress key={activePath} />}
      <a href="#main-content" className="skip-link">Skip to content</a>
      {stories && (
        <>
          <header className="stories-header">
            <Link href={backHref}><ArrowLeft size={16} aria-hidden="true" /> Back to {tabLabels[returnTab]}</Link>
            <nav aria-label="Portfolio navigation">
              <Link href="/projects">All projects <ArrowUpRight size={14} aria-hidden="true" /></Link>
              <a href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={14} aria-hidden="true" /></a>
            </nav>
          </header>
          <DetailSidebar key={activePath} activePath={activePath} returnTab={returnTab} />
        </>
      )}
      <main key={activePath} id="main-content" className="detail-content content-reveal">
        {children}
        {articleNavigation && (
          <nav className="story-navigation" aria-label="Article navigation">
            <Link href={backHref}>← Back to {tabLabels[returnTab]}</Link>
            {!stories && (
              <Link href={`${activePath}?view=stories&from=${returnTab}`}>
                Browse all stories →
              </Link>
            )}
          </nav>
        )}
      </main>
      {stories && <Footer />}
    </div>
  );
}
