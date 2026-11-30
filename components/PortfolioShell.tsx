import type { ReactNode } from "react";
import TopNav from "@/components/editorial/TopNav";
import Footer from "@/components/Footer";

type PortfolioShellProps = {
  children: ReactNode;
  activeSection?: "home" | "resume";
};

export default function PortfolioShell({ children }: PortfolioShellProps) {
  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <div
        aria-hidden="true"
        className="outer-gutter-dots pointer-events-none fixed inset-0 z-0"
      />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Framed Architectural Column (opaque plain black interior, dots strictly outside) */}
      <div className="relative z-10">
        <main
          id="main-content"
          tabIndex={-1}
          className="folio-sheet mx-auto flex min-h-screen w-full max-w-[740px] flex-col border-x border-line bg-white outline-none dark:bg-black"
        >
          <TopNav />
          <div className="flex-1">{children}</div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
