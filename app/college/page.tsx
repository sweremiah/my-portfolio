import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import CollegeContent from "@/components/CollegeContent";
import DeveloperRoomHero from "@/components/editorial/DeveloperRoomHero";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "College & Happenings — Jeremiah Manalang",
  alternates: { canonical: "/college" },
  openGraph: {
    title: "College & Happenings — Jeremiah Manalang",
    url: "/college",
    images: [defaultOgImage],
  },
};

export default function CollegePage() {
  return (
    <PortfolioLayout>
      <div className="folio-enter bg-paper">
        <DeveloperRoomHero variant="classroom">
          <div>
            <h1 className="m-0 font-name text-[36px] font-bold leading-[1.06] tracking-[-0.01em] text-ink sm:text-[42px]">
              College &amp; Happenings
            </h1>
            <p className="mt-1 m-0 text-[13.5px] text-muted">
              B.S. Computer Engineering · Leadership
            </p>
          </div>
        </DeveloperRoomHero>

        <CollegeContent />
      </div>
    </PortfolioLayout>
  );
}
