import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award, GraduationCap, Users } from "lucide-react";
import PortfolioLayout from "@/components/PortfolioLayout";
import DeveloperRoomHero from "@/components/editorial/DeveloperRoomHero";
import SectionHeading from "@/components/editorial/SectionHeading";
import CompanyLogo from "@/components/icons/CompanyLogo";
import { awards, education, leadershipExperience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export const metadata: Metadata = {
  title: "College & Happenings — Jeremiah Manalang",
  alternates: { canonical: "/college" },
  openGraph: {
    title: "College & Happenings — Jeremiah Manalang",
    url: "/college",
  },
};

export default function CollegePage() {
  return (
    <PortfolioLayout>
      <div className="folio-enter bg-paper">
        <DeveloperRoomHero variant="classroom">
          <div>
            <Link
              href="/"
              className="group mb-2 inline-flex items-center gap-1.5 text-[12.5px] text-muted no-underline transition-colors hover:text-ink"
            >
              <ArrowLeft
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              <span>Back to overview</span>
            </Link>
            <h1 className="m-0 font-name text-[36px] font-bold leading-[1.06] tracking-[-0.01em] text-ink sm:text-[42px]">
              College &amp; Happenings
            </h1>
            <p className="mt-1 m-0 text-[13.5px] text-muted">
              B.S. Computer Engineering · Leadership
            </p>
          </div>
        </DeveloperRoomHero>

        <header className="px-5 pb-6 pt-2 sm:px-6 sm:pb-7">
          <p className="m-0 text-[14.5px] leading-[1.68] text-muted">
            Student leadership roles, campus organizations, academic milestones,
            and awards from my Computer Engineering years.
          </p>
        </header>

        {/* Leadership Experience */}
        <section
          aria-labelledby="college-leadership-title"
          className="pt-4 scroll-mt-16"
        >
          <SectionHeading
            id="college-leadership-title"
            title="Leadership experience"
          />

          <div className="px-5 sm:px-6">
            <ul
              aria-label="Leadership experience"
              className="m-0 list-none space-y-5 p-0"
            >
              {leadershipExperience.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <span className="mt-1 flex w-5 shrink-0 items-center justify-center text-muted">
                    <Users size={15} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h3 className="m-0 text-[14.5px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink">
                        {item.organization}
                        <span
                          aria-hidden="true"
                          className="mx-1.5 font-normal text-muted/60"
                        >
                          ~
                        </span>
                        <span className="font-normal text-muted">
                          {item.role}
                        </span>
                      </h3>
                      <span className="whitespace-nowrap text-[12.5px] text-muted tabular-nums">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{parseBold(bullet)}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Education */}
        <section
          aria-labelledby="college-education-title"
          className="pt-10 scroll-mt-16"
        >
          <SectionHeading id="college-education-title" title="Education" />

          <div className="px-5 sm:px-6">
            <ul
              aria-label="Education details"
              className="m-0 list-none space-y-5 p-0"
            >
              {education.map((edu) => (
                <li key={edu.id} className="flex items-start gap-3">
                  <span className="mt-1 flex w-5 shrink-0 items-center justify-center">
                    <CompanyLogo id={edu.id} size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h3 className="m-0 text-[14.5px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink">
                        {edu.school}
                        <span
                          aria-hidden="true"
                          className="mx-1.5 font-normal text-muted/60"
                        >
                          ~
                        </span>
                        <span className="font-normal text-muted">
                          {edu.degree}
                        </span>
                      </h3>
                      <span className="whitespace-nowrap text-[12.5px] text-muted tabular-nums">
                        {edu.period}
                      </span>
                    </div>

                    <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-muted">
                      <GraduationCap size={13} aria-hidden="true" />
                      <span>
                        {edu.honor} · {edu.location}
                      </span>
                    </p>

                    <ul className="mt-2 list-disc space-y-1 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                      {edu.bullets.map((bullet) => (
                        <li key={bullet}>{parseBold(bullet)}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Awards & Recognition */}
        <section
          aria-labelledby="college-awards-title"
          className="pt-10 scroll-mt-16"
        >
          <SectionHeading
            id="college-awards-title"
            title="Awards & recognition"
          />

          <div className="px-5 sm:px-6">
            <ul
              aria-label="College awards and recognition"
              className="m-0 list-none space-y-3 p-0"
            >
              {awards.map((award) => (
                <li key={award.id} className="flex items-start gap-3 py-0.5">
                  <span className="mt-1 flex w-5 shrink-0 items-center justify-center text-muted">
                    <Award size={15} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="m-0 text-[14px] font-semibold leading-[1.4] text-ink">
                        {award.title}
                      </p>
                      <span className="whitespace-nowrap text-[12.5px] text-muted tabular-nums">
                        {award.company} · {award.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] leading-[1.6] text-muted">
                      {parseBold(award.description[0] ?? "")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </PortfolioLayout>
  );
}
