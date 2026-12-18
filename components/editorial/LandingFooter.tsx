"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { toast } from "sonner";
import { useSound } from "@/components/SoundProvider";
import { profile } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const ROLES = [
  "Systems Developer",
  "Design Engineer",
  "Computer Engineer",
] as const;

const SCRAMBLE_CHARS = "*}_{/#<>[]~+=?!";

const BREW_QUIPS = [
  "Fueling the next build",
  "Shipping what excites",
  "Late-night debugging fuel",
  "Powered by caffeine & curiosity",
  "One more commit, one more cup",
] as const;

const STEAM_PUFFS = [
  { x: 16, y: 18, w: 2, h: 2, dx: -2, dy: -13, delay: 0, dur: 1.9, maxOp: 0.78 },
  { x: 19, y: 17, w: 3, h: 2, dx: 1.5, dy: -15, delay: 0.28, dur: 2.1, maxOp: 0.9 },
  { x: 23, y: 18, w: 2, h: 2, dx: -1, dy: -14, delay: 0.55, dur: 1.85, maxOp: 0.84 },
  { x: 27, y: 17, w: 3, h: 2, dx: 2, dy: -15, delay: 0.82, dur: 2.0, maxOp: 0.86 },
  { x: 30, y: 18, w: 2, h: 2, dx: 1.5, dy: -12, delay: 1.1, dur: 1.75, maxOp: 0.72 },
  { x: 21, y: 16, w: 2, h: 2, dx: -1.5, dy: -16, delay: 1.35, dur: 2.15, maxOp: 0.82 },
  { x: 25, y: 16, w: 2, h: 2, dx: 1, dy: -14, delay: 1.62, dur: 1.9, maxOp: 0.78 },
] as const;

function PixelCoffeeMug({
  brewCount,
  burstKey,
  reducedMotion,
}: {
  brewCount: number;
  burstKey: number;
  reducedMotion: boolean;
}) {
  const mugControls = useAnimationControls();

  // Starts low (1) so click #1 visibly fills UP (2 -> 3 -> 4 -> 1)
  const fillStep = (brewCount % 4) + 1;
  const coffeeOffsetY = (4 - fillStep) * 1; // 3px (low) -> 0px (full)

  useEffect(() => {
    if (burstKey === 0 || reducedMotion) return;
    void mugControls.start({
      scale: [1, 0.91, 1.04, 1],
      rotate: [0, -4, 2, 0],
      transition: { duration: 0.36, ease: EASE },
    });
  }, [burstKey, reducedMotion, mugControls]);

  const outlineClass = "fill-[#2b231e] dark:fill-[#4a3f37]";

  return (
    <motion.svg
      viewBox="0 0 56 56"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      animate={mugControls}
      className="block h-28 w-28 overflow-visible [image-rendering:pixelated]"
    >
      <defs>
        <clipPath id="footer-mug-opening">
          <rect x="16" y="21" width="20" height="4" />
        </clipPath>
      </defs>

      {/* === PIXELATED GROUND SHADOW (centered on x=26) === */}
      <rect x="10" y="48" width="32" height="2" className="fill-ink/12 dark:fill-black/55" />
      <rect x="14" y="50" width="24" height="2" className="fill-ink/8 dark:fill-black/40" />

      {/* === PIXEL SAUCER (centered on x=26) === */}
      <rect x="8" y="42" width="36" height="2" className={outlineClass} />
      <rect x="8" y="44" width="36" height="2" className={outlineClass} />
      <rect x="12" y="46" width="28" height="2" className={outlineClass} />
      {/* Saucer ceramic body */}
      <rect x="10" y="43" width="32" height="2" className="fill-[#f3ece1] dark:fill-[#63564c]" />
      <rect x="12" y="45" width="28" height="1" className="fill-[#dfd5c6] dark:fill-[#4d423a]" />

      {/* === PIXEL MUG HANDLE (true transparent hole, clean inner outline) === */}
      {/* Outer handle outline */}
      <rect x="38" y="24" width="8" height="2" className={outlineClass} />
      <rect x="44" y="26" width="2" height="11" className={outlineClass} />
      <rect x="38" y="37" width="8" height="2" className={outlineClass} />
      {/* Inner handle outline */}
      <rect x="38" y="28" width="4" height="1" className={outlineClass} />
      <rect x="41" y="28" width="1" height="7" className={outlineClass} />
      <rect x="38" y="34" width="4" height="1" className={outlineClass} />
      {/* Handle ceramic fill */}
      <rect x="38" y="26" width="6" height="2" className="fill-[#efe7da] dark:fill-[#d6cbbd]" />
      <rect x="42" y="26" width="2" height="11" className="fill-[#d7ccbc] dark:fill-[#b3a696]" />
      <rect x="38" y="35" width="6" height="2" className="fill-[#cfc2b0] dark:fill-[#9c8f80]" />

      {/* === PIXEL MUG OUTER OUTLINE (centered on x=26: x=12..40) === */}
      <rect x="14" y="19" width="24" height="2" className={outlineClass} />
      <rect x="12" y="21" width="2" height="20" className={outlineClass} />
      <rect x="38" y="21" width="2" height="20" className={outlineClass} />
      <rect x="14" y="41" width="24" height="2" className={outlineClass} />
      <rect x="16" y="43" width="20" height="2" className={outlineClass} />

      {/* === MUG CERAMIC BODY (Pixel Shaded) === */}
      <rect x="14" y="21" width="24" height="20" className="fill-[#f7f1e7] dark:fill-[#e2d9cb]" />
      <rect x="16" y="41" width="20" height="2" className="fill-[#d7ccbc] dark:fill-[#b5a998]" />
      {/* Left specular highlight */}
      <rect x="15" y="27" width="2" height="12" className="fill-white/90 dark:fill-white/30" />
      <rect x="17" y="29" width="1" height="8" className="fill-white/55 dark:fill-white/15" />
      {/* Right cylindrical pixel shading */}
      <rect x="34" y="26" width="4" height="15" className="fill-[#e2d8c9] dark:fill-[#c4b9a8]" />
      <rect x="36" y="26" width="2" height="15" className="fill-[#cfc3b2] dark:fill-[#a89c8b]" />

      {/* === MUG OPENING & CLIPPED LAYERED COFFEE === */}
      <rect x="16" y="21" width="20" height="4" className="fill-[#3b2518] dark:fill-[#24150d]" />
      <g clipPath="url(#footer-mug-opening)">
        <motion.g
          initial={false}
          animate={{ y: coffeeOffsetY }}
          transition={
            reducedMotion ? { duration: 0 } : { duration: 0.3, ease: EASE }
          }
        >
          <rect x="16" y="21" width="20" height="5" fill="#5c3924" />
          <rect x="17" y="21" width="18" height="2" fill="#a87042" />
          <rect x="19" y="21" width="6" height="1" fill="#e8c79e" />
          <rect x="27" y="22" width="4" height="1" fill="#d9ad7c" />
        </motion.g>
      </g>
      {/* Lower rim lip */}
      <rect x="14" y="25" width="24" height="2" className="fill-[#e6ddd0] dark:fill-[#cfc4b4]" />
      <rect x="16" y="25" width="20" height="1" className="fill-[#2b231e]/25 dark:fill-[#0c0a09]/35" />

      {/* Cozy pixel heart emblem (centered on x=26: x=22..30) */}
      <g fill="#c2593f">
        <rect x="23" y="31" width="2" height="2" />
        <rect x="27" y="31" width="2" height="2" />
        <rect x="22" y="32" width="8" height="2" />
        <rect x="23" y="34" width="6" height="2" />
        <rect x="25" y="36" width="2" height="2" />
        <rect x="23" y="32" width="1" height="1" fill="#f3a68f" />
      </g>

      {/* === CHUNKY PIXELATED RISING SMOKE / STEAM (runs continuously) === */}
      {!reducedMotion && (
        <g>
          {STEAM_PUFFS.map((puff, i) => (
            <motion.g
              key={i}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                y: [0, puff.dy * 0.45, puff.dy],
                x: [0, puff.dx, -puff.dx * 0.6],
                opacity: [0, puff.maxOp, puff.maxOp * 0.65, 0],
              }}
              transition={{
                duration: puff.dur,
                delay: puff.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              <rect
                x={puff.x}
                y={puff.y}
                width={puff.w}
                height={puff.h}
                className="fill-[#78716c] dark:fill-[#c9bfb2]"
              />
              <rect
                x={puff.x + 1}
                y={puff.y + 2}
                width={Math.max(1, puff.w - 1)}
                height={1}
                className="fill-[#9c9286]/80 dark:fill-[#a69d93]/75"
              />
            </motion.g>
          ))}
        </g>
      )}

      {/* === REFILL STEAM & CREMA SPARKLE BURST ON CLICK === */}
      {burstKey > 0 && !reducedMotion && (
        <g key={`burst-${burstKey}`}>
          {[
            { x: 15, y: 18, dx: -7, dy: -11, w: 2, h: 2, fill: "#b45309" },
            { x: 21, y: 16, dx: -3, dy: -14, w: 3, h: 2, fill: "#92400e" },
            { x: 26, y: 15, dx: 1, dy: -16, w: 2, h: 2, fill: "#d97706" },
            { x: 31, y: 16, dx: 5, dy: -13, w: 3, h: 2, fill: "#78716c" },
            { x: 35, y: 18, dx: 8, dy: -10, w: 2, h: 2, fill: "#a87042" },
            { x: 24, y: 17, dx: -1, dy: -12, w: 2, h: 2, fill: "#f59e0b" },
          ].map((spark, i) => (
            <motion.rect
              key={i}
              x={spark.x}
              y={spark.y}
              width={spark.w}
              height={spark.h}
              fill={spark.fill}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: spark.dx,
                y: spark.dy,
                opacity: [1, 0.9, 0],
              }}
              transition={{ duration: 0.62, ease: EASE }}
            />
          ))}
        </g>
      )}
    </motion.svg>
  );
}

export default function LandingFooter() {
  const [brewCount, setBrewCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayRole, setDisplayRole] = useState<string>(ROLES[0]);
  const [copied, setCopied] = useState(false);
  const [publicStats, setPublicStats] = useState<{
    totalViews: number;
    totalCups: number;
  } | null>(null);
  const scrambleTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { play } = useSound();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            configured?: boolean;
            totalViews?: number;
            totalCups?: number;
          } | null
        ) => {
          if (
            !cancelled &&
            data?.configured &&
            typeof data.totalViews === "number" &&
            typeof data.totalCups === "number"
          ) {
            setPublicStats({
              totalViews: data.totalViews,
              totalCups: data.totalCups,
            });
          }
        }
      )
      .catch(() => undefined);

    return () => {
      cancelled = true;
      if (scrambleTimerRef.current) {
        window.clearInterval(scrambleTimerRef.current);
      }
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function runScramble(target: string) {
    if (reducedMotion) {
      setDisplayRole(target);
      return;
    }

    if (scrambleTimerRef.current) {
      window.clearInterval(scrambleTimerRef.current);
    }

    let frame = 0;
    const totalFrames = target.length + 6;
    scrambleTimerRef.current = window.setInterval(() => {
      frame += 1;
      const lockedCount = Math.max(0, frame - 4);
      const nextText = target
        .split("")
        .map((char, idx) => {
          if (char === " " || idx < lockedCount) return char;
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");

      setDisplayRole(nextText);

      if (frame >= totalFrames) {
        if (scrambleTimerRef.current) {
          window.clearInterval(scrambleTimerRef.current);
          scrambleTimerRef.current = null;
        }
        setDisplayRole(target);
      }
    }, 28);
  }

  function handleRoleHover() {
    play("tick", roleIdx);
    runScramble(ROLES[roleIdx]);
  }

  function handleRoleClick() {
    const nextIndex = (roleIdx + 1) % ROLES.length;
    setRoleIdx(nextIndex);
    play("tick", nextIndex);
    runScramble(ROLES[nextIndex]);
  }

  function handleBrew() {
    const next = brewCount + 1;
    setBrewCount(next);
    setBurstKey((k) => k + 1);
    play("note", next - 1);

    setPublicStats((prev) =>
      prev ? { ...prev, totalCups: prev.totalCups + 1 } : prev
    );

    void fetch("/api/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "mug_refill" }),
      keepalive: true,
    }).catch(() => undefined);
  }

  async function handleCopyEmail() {
    play("success");
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: profile.email,
      });
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function handleScrollTop() {
    play("click");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
    const main = document.getElementById("main-content");
    if (main) {
      main.focus({ preventScroll: true });
    }
  }

  const activeQuip =
    brewCount === 0
      ? "Tap the mug to refill"
      : `Cup #${brewCount} · ${BREW_QUIPS[(brewCount - 1) % BREW_QUIPS.length]}`;

  return (
    <footer className="mt-14 flex flex-col items-center px-5 pb-12 pt-8 text-center sm:px-6 sm:pb-14">
      {/* Quote */}
      <figure className="m-0 flex flex-col items-center">
        <span
          aria-hidden="true"
          className="mb-1 select-none font-serif text-[28px] leading-none text-muted/45"
        >
          &ldquo;
        </span>
        <blockquote className="m-0 font-serif text-[32px] italic leading-[1.16] tracking-[-0.01em] text-ink sm:text-[38px]">
          Do What Excites
        </blockquote>
        <figcaption className="mt-2 font-mono text-[12px] tracking-[0.06em] text-muted">
          Kelly Wakasa
        </figcaption>
      </figure>

      {/* Interactive Pixel Coffee Mug */}
      <div className="mt-7 flex flex-col items-center">
        <button
          type="button"
          onClick={handleBrew}
          aria-label={
            brewCount === 0
              ? "Refill the developer's coffee mug"
              : `Refill coffee mug (${brewCount} ${brewCount === 1 ? "cup" : "cups"} brewed)`
          }
          className="group relative inline-flex cursor-pointer flex-col items-center rounded-xl border-0 bg-transparent p-1.5 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 motion-reduce:transition-none"
        >
          <PixelCoffeeMug
            brewCount={brewCount}
            burstKey={burstKey}
            reducedMotion={Boolean(reducedMotion)}
          />
        </button>

        <div
          aria-live="polite"
          aria-atomic="true"
          className="mt-0.5 min-h-[20px]"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={activeQuip}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="m-0 font-mono text-[11.5px] text-muted"
            >
              {activeQuip}
            </motion.p>
          </AnimatePresence>
        </div>

        {publicStats && (
          <p className="mt-1.5 m-0 font-mono text-[11px] text-muted/85 tabular-nums">
            {publicStats.totalViews.toLocaleString("en-US")}{" "}
            {publicStats.totalViews === 1 ? "view" : "views"}
            <span aria-hidden="true" className="mx-1.5 opacity-55">
              ·
            </span>
            {publicStats.totalCups.toLocaleString("en-US")}{" "}
            {publicStats.totalCups === 1 ? "cup" : "cups"}
          </p>
        )}
      </div>

      {/* Unified Colophon + Click-to-Cycle Scramble Role */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13.5px]">
        <span className="font-semibold tracking-[-0.01em] text-ink">
          {profile.name}
        </span>
        <span aria-hidden="true" className="text-muted/50">
          ·
        </span>
        <button
          type="button"
          onMouseEnter={handleRoleHover}
          onClick={handleRoleClick}
          aria-label={`Role: ${ROLES[roleIdx]}. Click to cycle role.`}
          className="inline-flex min-h-[36px] min-w-[18ch] cursor-pointer items-center justify-center rounded-md border-0 bg-transparent px-1.5 font-mono text-[12.5px] text-muted underline decoration-dotted decoration-muted/45 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/60 sm:min-h-[28px] sm:justify-start"
        >
          {displayRole}
        </button>
        <span className="sr-only" aria-live="polite">
          {ROLES[roleIdx]}
        </span>
      </div>

      {/* Links + Back to Top unified below */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-muted">
        <nav
          aria-label="Elsewhere"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12px] sm:text-[11.5px]"
        >
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${profile.email}`}
            className={`inline-flex min-h-[44px] cursor-pointer items-center border-0 bg-transparent p-0 font-mono text-[12px] transition-colors sm:min-h-[32px] sm:text-[11.5px] ${
              copied
                ? "text-status"
                : "text-muted hover:text-ink active:text-ink"
            }`}
          >
            {copied ? "Copied!" : "Email"}
          </button>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play("click")}
            aria-label="LinkedIn (opens in a new tab)"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play("click")}
            aria-label="GitHub (opens in a new tab)"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
          >
            GitHub
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play("click")}
            aria-label="Instagram (opens in a new tab)"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
          >
            Instagram
          </a>
        </nav>

        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-paper text-muted transition-colors hover:border-line-strong hover:bg-soft hover:text-ink active:scale-95 motion-reduce:transition-none sm:h-8 sm:w-8"
        >
          <ArrowUp size={14} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
