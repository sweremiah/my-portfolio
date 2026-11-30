"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PortfolioShell from "@/components/PortfolioShell";
import DetailSidebar from "@/components/DetailSidebar";
import ReadingProgress from "@/components/ReadingProgress";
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
    <PortfolioShell>
      <ReadingProgress key={activePath} />

      {stories && (
        <DetailSidebar
          key={activePath}
          activePath={activePath}
          returnTab={returnTab}
        />
      )}

      <div key={activePath} className="min-w-0 folio-enter">
        {children}
        {articleNavigation && (
          <nav
            aria-label="Article navigation"
            className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-line px-5 py-5 font-mono text-[11.5px] text-muted sm:px-6"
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
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <span>Browse all stories</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </PortfolioShell>
  );
}
