"use client";

import { Trophy } from "lucide-react";
import { useSound } from "@/components/SoundProvider";
import { awards } from "@/data/portfolio";

export default function AwardsList({
  compact = false,
  homepageOnly = false,
}: {
  compact?: boolean;
  homepageOnly?: boolean;
}) {
  const { play } = useSound();
  const visibleAwards = homepageOnly
    ? awards.filter((award) => award.homepage).slice(0, 3)
    : awards;

  return (
    <div className={compact ? undefined : "px-5 sm:px-6"}>
      <ul
        aria-label="Recognition and awards"
        className="m-0 list-none space-y-0.5 p-0"
      >
        {visibleAwards.map((award, idx) => {
          const displayTitle = award.short_title ?? award.title;
          const [mainTitle, placement] = displayTitle.split(/\s*(?:~|—)\s*/);
          return (
            <li
              key={award.id}
              onMouseEnter={() => play("note", idx)}
              className="group -mx-2 flex items-center justify-between gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-soft/45"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="flex w-4 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
                  <Trophy size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span
                  className={`truncate leading-[1.4] ${
                    compact ? "text-[13px]" : "text-[14px]"
                  }`}
                >
                  <span className="font-semibold tracking-[-0.01em] text-ink">
                    {mainTitle}
                  </span>
                  {placement && (
                    <>
                      <span
                        aria-hidden="true"
                        className="mx-1 text-muted/60"
                      >
                        ~
                      </span>
                      <span className="font-normal text-muted">
                        {placement}
                      </span>
                    </>
                  )}
                </span>
              </span>

              {!compact && (
                <span className="shrink-0 whitespace-nowrap text-right text-[12.5px] text-muted">
                  {award.company}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
