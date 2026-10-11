import PortfolioLayout from "@/components/PortfolioLayout";
import Hero from "@/components/Hero";
import LandingIntro from "@/components/LandingIntro";
import ExperienceSummary from "@/components/ExperienceSummary";
import LandingProjects from "@/components/LandingProjects";
import LandingAwards from "@/components/LandingAwards";
import LandingStack from "@/components/LandingStack";
import { parseLandingTab } from "@/lib/landingTabs";

export default async function Home({ searchParams }: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const params = await searchParams;
  const tab = Array.isArray(params.tab) ? params.tab[0] : params.tab;
  // Serialize one selection and one content tree for SSR and hydration.
  const activeTab = parseLandingTab(tab);
  return (
    <PortfolioLayout landing>
      <LandingIntro
        activeTab={activeTab}
        bio={<Hero />}
        experience={<ExperienceSummary />}
        projects={<LandingProjects from="projects" />}
        awards={<LandingAwards />}
        stack={<LandingStack />}
      />
    </PortfolioLayout>
  );
}
