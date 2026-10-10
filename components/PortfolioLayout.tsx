import SkylineBackground from "@/components/SkylineBackground";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";

type PortfolioLayoutProps = {
  children: ReactNode;
  landing?: boolean;
};

export default function PortfolioLayout({ children, landing = false }: PortfolioLayoutProps) {
  return (
    <div className={landing ? "site-shell landing-layout" : "site-shell"}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <main id="main-content">
        {children}
        {!landing && <Footer />}
      </main>
      {landing && (
        <aside className="landing-image landing-skyline" aria-hidden="true">
          <SkylineBackground />
          <div className="skyline-overlay" />
        </aside>
      )}
    </div>
  );
}
