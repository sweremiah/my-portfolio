import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import DeveloperRoomHero from "@/components/editorial/DeveloperRoomHero";
import ResumeExperience from "@/components/ResumeExperience";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Experiences — Jeremiah Manalang",
  alternates: { canonical: "/experiences" },
  openGraph: { title: "Experiences — Jeremiah Manalang", url: "/experiences", images: [defaultOgImage] },
};

export default function ExperiencesPage() {
  return (
    <PortfolioLayout>
      <div className="folio-enter">
        <DeveloperRoomHero variant="office">
          <div>
            <h1 className="m-0 font-name text-[38px] font-bold leading-[1.06] tracking-[-0.01em] text-ink sm:text-[44px]">
              Experience
            </h1>
            <p className="mt-1 m-0 text-[13.5px] text-muted">
              Enterprise roles &amp; internships
            </p>
          </div>
        </DeveloperRoomHero>

        <div className="pt-2">
          <ResumeExperience />
        </div>
      </div>
    </PortfolioLayout>
  );
}
