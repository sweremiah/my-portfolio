import { ArrowUpRight, MapPin } from "lucide-react";
import CvDownload from "@/components/CvDownload";
import BackgroundDossier from "@/components/BackgroundDossier";
import WilconStatusBadge from "@/components/editorial/WilconStatusBadge";
import { profile } from "@/data/portfolio";

export default function Resume() {
  return (
    <div className="folio-enter">
      {/* Dossier Header */}
      <header
        id="summary"
        className="border-b border-dashed border-line px-5 py-6 sm:px-6 sm:py-7"
        aria-labelledby="summary-heading"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1
            id="summary-heading"
            className="m-0 font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.015em] text-ink sm:text-[38px]"
          >
            Background &amp; Résumé
          </h1>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-muted">
            <MapPin size={12} aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
          <span className="text-[14px] font-medium text-muted">
            {profile.title}
          </span>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <WilconStatusBadge />
        </div>

        <p className="mt-4 max-w-[62ch] text-[14.5px] leading-[1.72] text-muted">
          <span className="font-medium text-ink">{profile.tagline}</span>{" "}
          {profile.about}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open résumé PDF (opens in a new tab)"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-ink px-4 text-[12.5px] font-medium text-paper transition-opacity hover:opacity-90 active:scale-[0.99]"
          >
            <span>Résumé PDF</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <CvDownload />
        </div>
      </header>

      {/* Interactive Shadcn Tabs / Accordion Dossier */}
      <BackgroundDossier />
    </div>
  );
}
