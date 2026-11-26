import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import ResumeExperience from "@/components/ResumeExperience";

export const metadata: Metadata = {
  title: "Experiences — Jeremiah Manalang",
  alternates: { canonical: "/experiences" },
  openGraph: { title: "Experiences — Jeremiah Manalang", url: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <PortfolioLayout>
      <section className="px-4 py-9 sm:px-6 sm:py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[28px]">
            Experience
          </h1>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
            Software engineering roles, internships, and student leadership
            across enterprise operations and university organizations.
          </p>
        </div>

        <ResumeExperience />
      </section>
    </PortfolioLayout>
  );
}
