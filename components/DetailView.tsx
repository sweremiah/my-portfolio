"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import DetailSidebar from "@/components/DetailSidebar";
import ReadingProgress from "@/components/ReadingProgress";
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
    <div className="detail-layout">
      {stories && <ReadingProgress key={activePath} />}
      <a href="#main-content" className="skip-link">Skip to content</a>
      {stories && <DetailSidebar activePath={activePath} returnTab={returnTab} />}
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
    </div>
  );
}
