import PortfolioLayout from "@/components/PortfolioLayout";
import Hero from "@/components/Hero";
import LandingIntro from "@/components/LandingIntro";
import Resume from "@/components/Resume";
import { parseLandingTab } from "@/lib/landingTabs";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const params = await searchParams;
  const tab = Array.isArray(params.tab) ? params.tab[0] : params.tab;
  const activeTab = parseLandingTab(tab);

  return (
    <PortfolioLayout
      activeSection={activeTab === "resume" ? "resume" : "home"}
      hideHeader={activeTab !== "resume"}
    >
      <LandingIntro activeTab={activeTab} bio={<Hero />} resume={<Resume />} />
    </PortfolioLayout>
  );
}
