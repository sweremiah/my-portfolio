"use client";

import dynamic from "next/dynamic";
import LoadingIndicator from "@/components/LoadingIndicator";

const ContributionHeatmap = dynamic(() => import("@/components/ContributionHeatmap"), {
  ssr: false,
  loading: () => <LoadingIndicator variant="section" label="Loading GitHub activity…" />,
});

export default function ClientContributionHeatmap() {
  return <ContributionHeatmap />;
}
