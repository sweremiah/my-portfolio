"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSound } from "@/components/SoundProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

type MarginNoteProps = {
  side: "left" | "right";
  line1: string;
  line2?: string;
  href?: string;
  ariaLabel?: string;
};

export default function MarginNote({
  side,
  line1,
  line2,
  href,
  ariaLabel,
}: MarginNoteProps) {
  const reduced = useReducedMotion();
  const { play } = useSound();
  const isRight = side === "right";

  const content = (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 4 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
      className={`flex flex-col ${
        isRight ? "items-start text-left" : "items-end text-right"
      }`}
    >
      <span
        className={`block font-name text-[17px] font-semibold leading-[1.08] tracking-[0.01em] text-muted/85 transition-colors duration-200 ${
          href ? "group-hover/note:text-ink" : ""
        } ${isRight ? "-rotate-3" : "rotate-2"}`}
      >
        <span className="block whitespace-nowrap">{line1}</span>
        {line2 && <span className="block whitespace-nowrap">{line2}</span>}
      </span>

      {/* Hand-drawn curved arrow pointing inward toward the anchored row */}
      <svg
        width="54"
        height="34"
        viewBox="0 0 54 34"
        fill="none"
        aria-hidden="true"
        className={`mt-0.5 overflow-visible text-muted/70 transition-colors duration-200 ${
          href ? "group-hover/note:text-ink/80" : ""
        } ${isRight ? "-ml-3" : "-mr-3 -scale-x-100"}`}
      >
        <motion.path
          d="M 40 3 C 42 17, 30 27, 7 25"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
        />
        <motion.path
          d="M 14 20 L 6 25 L 13 31"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { opacity: 0, pathLength: 0 }}
          whileInView={{ opacity: 1, pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.28, delay: 0.65, ease: EASE }}
        />
      </svg>
    </motion.div>
  );

  const positionClass = isRight
    ? "left-[calc(100%+20px)] -top-[50px]"
    : "right-[calc(100%+20px)] -top-[50px]";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel ?? `${line1}${line2 ? ` ${line2}` : ""}`}
        onClick={() => play("click")}
        className={`group/note absolute ${positionClass} z-20 hidden select-none no-underline lg:flex`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${positionClass} z-20 hidden select-none lg:flex`}
    >
      {content}
    </div>
  );
}

function formatDownloadCount(count: number): string {
  if (count >= 10000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return count.toLocaleString("en-US");
}

export function ExcelMappingInstallNote() {
  const [downloads, setDownloads] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/npm-downloads")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { downloads?: unknown } | null) => {
        if (
          !cancelled &&
          data &&
          typeof data.downloads === "number" &&
          data.downloads > 0
        ) {
          setDownloads(data.downloads);
        }
      })
      .catch(() => {
        // Silently omit note if offline
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (downloads === null) return null;

  return (
    <MarginNote
      side="left"
      line1="Installed by"
      line2={`${formatDownloadCount(downloads)} devs`}
      href="https://www.npmjs.com/package/@jeremiahmanalang/excel-mapping"
      ariaLabel={`Installed by ${formatDownloadCount(downloads)} devs on npm (opens in a new tab)`}
    />
  );
}
