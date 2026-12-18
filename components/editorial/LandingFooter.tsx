"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SiGithub } from "react-icons/si";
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
  { x: 16, y: 18, w: 2, h: 2, dx: -2, dy: -13, delay: 0, dur: 1.9, maxOp: 0.72 },
  { x: 19, y: 17, w: 3, h: 2, dx: 1.5, dy: -15, delay: 0.28, dur: 2.1, maxOp: 0.85 },
  { x: 23, y: 18, w: 2, h: 2, dx: -1, dy: -14, delay: 0.55, dur: 1.85, maxOp: 0.78 },
  { x: 27, y: 17, w: 3, h: 2, dx: 2, dy: -15, delay: 0.82, dur: 2.0, maxOp: 0.8 },
  { x: 30, y: 18, w: 2, h: 2, dx: 1.5, dy: -12, delay: 1.1, dur: 1.75, maxOp: 0.65 },
  { x: 21, y: 16, w: 2, h: 2, dx: -1.5, dy: -16, delay: 1.35, dur: 2.15, maxOp: 0.75 },
  { x: 25, y: 16, w: 2, h: 2, dx: 1, dy: -14, delay: 1.62, dur: 1.9, maxOp: 0.7 },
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
  // Fill level rises with each refill tap (1..4)
  const fillStep = brewCount === 0 ? 3 : ((brewCount - 1) % 4) + 1;
  const coffeeOffsetY = (4 - fillStep) * 1; // 0..3px inside top rim

  return (
    <motion.svg
      viewBox="0 0 56 56"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      key={burstKey > 0 ? `mug-tap-${burstKey}` : "mug-idle"}
      initial={
        burstKey > 0 && !reducedMotion
          ? { scale: 0.91, rotate: -4 }
          : { scale: 1, rotate: 0 }
      }
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 17 }}
      className="block h-24 w-24 overflow-visible [image-rendering:pixelated]"
    >
      {/* === PIXELATED GROUND SHADOW === */}
      <rect x="11" y="48" width="32" height="2" className="fill-ink/12 dark:fill-black/55" />
      <rect x="15" y="50" width="24" height="2" className="fill-ink/8 dark:fill-black/40" />

      {/* === PIXEL SAUCER (Outlined) === */}
      {/* Saucer outline */}
      <rect x="8" y="43" width="38" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="10" y="45" width="34" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="14" y="47" width="26" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      {/* Saucer ceramic body */}
      <rect x="10" y="43" width="34" height="2" className="fill-[#f3ece1] dark:fill-[#4a4038]" />
      <rect x="12" y="45" width="30" height="2" className="fill-[#dfd5c6] dark:fill-[#38302a]" />
      <rect x="14" y="43" width="12" height="1" className="fill-white/80 dark:fill-white/15" />

      {/* === PIXEL MUG HANDLE (Right side, outlined) === */}
      <rect x="38" y="25" width="8" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="44" y="27" width="2" height="10" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="38" y="37" width="8" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="38" y="29" width="4" height="6" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      {/* Handle ceramic fill */}
      <rect x="38" y="27" width="6" height="2" className="fill-[#efe7da] dark:fill-[#d6cbbd]" />
      <rect x="42" y="27" width="2" height="10" className="fill-[#d7ccbc] dark:fill-[#b3a696]" />
      <rect x="38" y="35" width="6" height="2" className="fill-[#cfc2b0] dark:fill-[#9c8f80]" />
      {/* Handle hole */}
      <rect x="38" y="29" width="4" height="6" className="fill-paper" />

      {/* === PIXEL MUG OUTER OUTLINE === */}
      <rect x="14" y="19" width="24" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="12" y="21" width="2" height="20" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="38" y="21" width="2" height="20" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="14" y="41" width="24" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />
      <rect x="16" y="43" width="20" height="2" className="fill-[#2b231e] dark:fill-[#0c0a09]" />

      {/* === MUG CERAMIC BODY (Pixel Shaded) === */}
      <rect x="14" y="21" width="24" height="20" className="fill-[#f7f1e7] dark:fill-[#e2d9cb]" />
      <rect x="16" y="41" width="20" height="2" className="fill-[#d7ccbc] dark:fill-[#b5a998]" />
      {/* Left specular highlight */}
      <rect x="15" y="27" width="2" height="12" className="fill-white/90 dark:fill-white/30" />
      <rect x="17" y="29" width="1" height="8" className="fill-white/55 dark:fill-white/15" />
      {/* Right cylindrical pixel shading */}
      <rect x="34" y="26" width="4" height="15" className="fill-[#e2d8c9] dark:fill-[#c4b9a8]" />
      <rect x="36" y="26" width="2" height="15" className="fill-[#cfc3b2] dark:fill-[#a89c8b]" />
      {/* Inner rim lip */}
      <rect x="14" y="25" width="24" height="2" className="fill-[#e6ddd0] dark:fill-[#cfc4b4]" />

      {/* === MUG OPENING & LAYERED COFFEE === */}
      <rect x="16" y="21" width="20" height="5" className="fill-[#3b2518] dark:fill-[#24150d]" />
      <motion.g
        initial={false}
        animate={{ y: coffeeOffsetY }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {/* Rich dark espresso */}
        <rect x="16" y="21" width="20" height="4" fill="#5c3924" />
        {/* Golden crema layer */}
        <rect x="17" y="21" width="18" height="2" fill="#a87042" />
        {/* Frothy latte art pixel swirl */}
        <rect x="19" y="21" width="6" height="1" fill="#e8c79e" />
        <rect x="27" y="22" width="4" height="1" fill="#d9ad7c" />
      </motion.g>
      {/* Re-mask lower lip so rising/lowering coffee stays cleanly inside rim */}
      <rect x="14" y="25" width="24" height="2" className="fill-[#e6ddd0] dark:fill-[#cfc4b4]" />
      <rect x="16" y="25" width="20" height="1" className="fill-[#2b231e]/25 dark:fill-[#0c0a09]/35" />

      {/* Cozy pixel heart emblem on mug front */}
      <g fill="#c2593f">
        <rect x="22" y="31" width="2" height="2" />
        <rect x="26" y="31" width="2" height="2" />
        <rect x="21" y="32" width="8" height="2" />
        <rect x="22" y="34" width="6" height="2" />
        <rect x="24" y="36" width="2" height="2" />
        {/* Tiny pixel shine on heart */}
        <rect x="22" y="32" width="1" height="1" fill="#f3a68f" />
      </g>

      {/* === CHUNKY PIXELATED RISING SMOKE / STEAM === */}
      {!reducedMotion && (
        <g>
          {STEAM_PUFFS.map((puff, i) => (
            <motion.g
              key={i}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                y: [0, puff.dy * 0.45, puff.dy],
                x: [0, puff.dx, -puff.dx * 0.6],
                opacity: [0, puff.maxOp, puff.maxOp * 0.6, 0],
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
                className="fill-[#9c9286] dark:fill-[#b8aea2]"
              />
              {/* Trailing pixel tail for chunky pixelated smoke feel */}
              <rect
                x={puff.x + 1}
                y={puff.y + 2}
                width={Math.max(1, puff.w - 1)}
                height={1}
                className="fill-[#b5aba0]/70 dark:fill-[#9c9286]/65"
              />
            </motion.g>
          ))}
        </g>
      )}

      {/* === REFILL STEAM & CREMA SPARKLE BURST ON CLICK === */}
      {burstKey > 0 && !reducedMotion && (
        <g key={`burst-${burstKey}`}>
          {[
            { x: 15, y: 18, dx: -7, dy: -11, w: 2, h: 2, fill: "#d97706" },
            { x: 21, y: 16, dx: -3, dy: -14, w: 3, h: 2, fill: "#e8c79e" },
            { x: 26, y: 15, dx: 1, dy: -16, w: 2, h: 2, fill: "#f59e0b" },
            { x: 31, y: 16, dx: 5, dy: -13, w: 3, h: 2, fill: "#d6cfc2" },
            { x: 35, y: 18, dx: 8, dy: -10, w: 2, h: 2, fill: "#b88456" },
            { x: 24, y: 17, dx: -1, dy: -12, w: 2, h: 2, fill: "#fbbf24" },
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
  const scrambleTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { play } = useSound();

  useEffect(() => {
    return () => {
      if (scrambleTimerRef.current) {
        window.clearInterval(scrambleTimerRef.current);
      }
    };
  }, []);

  function scrambleToRole(nextIndex: number) {
    const target = ROLES[nextIndex % ROLES.length];
    setRoleIdx(nextIndex % ROLES.length);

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

  function handleBrew() {
    const next = brewCount + 1;
    setBrewCount(next);
    setBurstKey((k) => k + 1);
    play("note", next - 1);
  }

  function handleScrollTop() {
    play("click");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  const activeQuip =
    brewCount === 0
      ? "Tap the mug to refill"
      : `Cup #${brewCount} · ${BREW_QUIPS[(brewCount - 1) % BREW_QUIPS.length]}`;

  return (
    <footer className="mt-14 flex flex-col items-center px-5 pb-12 pt-8 text-center sm:px-6 sm:pb-14">
      {/* Quote */}
      <span
        aria-hidden="true"
        className="mb-1 select-none font-serif text-[28px] leading-none text-accent/80"
      >
        &ldquo;
      </span>
      <blockquote className="m-0 font-serif text-[32px] italic leading-[1.16] tracking-[-0.01em] text-ink sm:text-[38px]">
        Do What Excites
      </blockquote>
      <p className="mt-2 m-0 font-mono text-[12px] tracking-[0.06em] text-muted">
        Kelly Wakasa
      </p>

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
          className="group relative inline-flex cursor-pointer flex-col items-center rounded-xl border-0 bg-transparent p-2 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          <PixelCoffeeMug
            brewCount={brewCount}
            burstKey={burstKey}
            reducedMotion={Boolean(reducedMotion)}
          />
        </button>

        <div className="mt-0.5 h-5">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeQuip}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="m-0 font-mono text-[11.5px] text-muted"
            >
              {activeQuip}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Unified Colophon + Scramble Role */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13.5px]">
        <span className="font-semibold tracking-[-0.01em] text-ink">
          {profile.name}
        </span>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (opens in a new tab)"
          onClick={() => play("click")}
          className="inline-flex items-center justify-center text-ink transition-opacity hover:opacity-75"
        >
          <SiGithub size={14} aria-hidden="true" />
        </a>
        <span aria-hidden="true" className="text-muted/50">
          ·
        </span>
        <button
          type="button"
          onMouseEnter={() => {
            play("tick", roleIdx);
            scrambleToRole(roleIdx + 1);
          }}
          onClick={() => {
            play("tick", roleIdx);
            scrambleToRole(roleIdx + 1);
          }}
          aria-label={`Role: ${ROLES[roleIdx]}. Click or hover to cycle.`}
          className="cursor-pointer border-0 bg-transparent p-0 font-mono text-[12.5px] text-muted transition-colors hover:text-ink"
        >
          {displayRole}
        </button>
      </div>

      {/* Links + Back to Top unified below */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-muted">
        <nav
          aria-label="Elsewhere"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[12px] sm:text-[11.5px]"
        >
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-[40px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
          >
            Email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
          >
            GitHub
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
          >
            Instagram
          </a>
        </nav>

        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-paper text-muted transition-colors hover:border-line-strong hover:bg-soft hover:text-ink active:scale-95"
        >
          <ArrowUp size={13.5} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
