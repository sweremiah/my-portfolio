import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import DetailView from "@/components/DetailView";
import PortfolioShell from "@/components/PortfolioShell";
import LoadingIndicator from "@/components/LoadingIndicator";

type DetailLayoutProps = {
  activePath: string;
  children: ReactNode;
  articleNavigation?: boolean;
};

export default async function DetailLayout({
  activePath,
  children,
  articleNavigation,
}: DetailLayoutProps) {
  // Resolve the reading mode during the request, not only after hydration.
  await connection();
  return (
    <Suspense
      fallback={
        <PortfolioShell>
          <div className="border-b border-dashed border-line px-5 py-4 sm:px-6">
            <LoadingIndicator label="Loading story…" />
          </div>
          {children}
        </PortfolioShell>
      }
    >
      <DetailView
        activePath={activePath}
        articleNavigation={articleNavigation}
      >
        {children}
      </DetailView>
    </Suspense>
  );
}
