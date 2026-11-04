import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import DetailView from "@/components/DetailView";
import LoadingIndicator from "@/components/LoadingIndicator";

type DetailLayoutProps = {
  activePath: string;
  children: ReactNode;
  articleNavigation?: boolean;
};

export default async function DetailLayout({ activePath, children, articleNavigation }: DetailLayoutProps) {
  // Resolve the reading mode during the request, not only after hydration.
  await connection();
  return (
    <Suspense fallback={
      <div className="detail-layout">
        <main id="main-content" className="detail-content"><LoadingIndicator variant="section" label="Loading story…" />{children}</main>
      </div>
    }>
      <DetailView activePath={activePath} articleNavigation={articleNavigation}>
        {children}
      </DetailView>
    </Suspense>
  );
}
