"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import DetailSidebar from "@/components/DetailSidebar";
import ReadingProgress from "@/components/ReadingProgress";
import Footer from "@/components/Footer";
import { parseLandingTab, landingTabHref, tabLabels } from "@/lib/landingTabs";

type DetailViewProps = {
  activePath: string;
  articleNavigation?: boolean;
  children: ReactNode;
};

export default function DetailView({
  activePath,
  articleNavigation,
  children,
}: DetailViewProps) {
  const searchParams = useSearchParams();
  const stories = searchParams.get("view") === "stories";
  const returnTab = parseLandingTab(searchParams.get("from"));
  const backHref = landingTabHref(returnTab);

  return (
    <div className="canvas-dots min-h-screen">
      <ReadingProgress key={activePath} />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="mx-auto flex min-h-screen max-w-[760px] flex-col border-x border-line bg-surface shadow-[0_0_40px_rgba(0,0,0,0.03)] dark:shadow-none">
        <SiteHeader />

        {stories && (
          <DetailSidebar
            key={activePath}
            activePath={activePath}
            returnTab={returnTab}
          />
        )}

        <main
          key={activePath}
          id="main-content"
          className="flex-1 min-w-0 content-reveal"
        >
          {children}
          {articleNavigation && (
            <nav
              aria-label="Article navigation"
              className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-6 font-mono text-xs text-muted sm:px-6"
            >
              <Link
                href={backHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Back to {tabLabels[returnTab]}</span>
              </Link>
              {!stories && (
                <Link
                  href={`${activePath}?view=stories&from=${returnTab}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  <span>Browse all stories</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}
            </nav>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
