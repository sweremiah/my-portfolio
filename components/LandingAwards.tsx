import { awards } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import ImageModal from "@/components/ImageModal";

export default function LandingAwards() {
  return (
    <div className="grid gap-3.5">
      {awards.map((award) => (
        <article
          key={award.id}
          className="rounded-lg border border-line bg-surface p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-ink">
                {award.title}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-muted">
                {award.fullcompany}
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
              {award.period}
            </span>
          </div>
          <div className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-muted">
            {award.description.map((description) => (
              <p key={description}>{parseBold(description)}</p>
            ))}
          </div>
          <div className="mt-3">
            <ImageModal src={award.image} title={award.title} label="View photo" />
          </div>
        </article>
      ))}
    </div>
  );
}
