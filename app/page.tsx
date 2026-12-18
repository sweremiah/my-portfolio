import PortfolioLayout from "@/components/PortfolioLayout";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <PortfolioLayout activeSection="home" hideHeader={false}>
      <div className="content-reveal">
        <Hero />
      </div>
    </PortfolioLayout>
  );
}
