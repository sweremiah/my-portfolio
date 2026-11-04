import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import TechCuriosityBackground from "@/components/TechCuriosityBackground";

type PortfolioLayoutProps = {
  children: ReactNode;
  landing?: boolean;
};

export default function PortfolioLayout({ children, landing = false }: PortfolioLayoutProps) {
  return (
    <div className={landing ? "site-shell landing-layout" : "site-shell"}>
      {landing && <TechCuriosityBackground />}
      <a href="#main-content" className="skip-link">Skip to content</a>
      <main id="main-content">
        {children}
        {!landing && <Footer />}
      </main>
    </div>
  );
}
