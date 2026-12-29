"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import { ArrowUp, Check, Mail } from "lucide-react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SiGithub, SiInstagram } from "react-icons/si";
import { toast } from "sonner";
import { useSound } from "@/components/SoundProvider";
import type { RoomVariant } from "@/components/editorial/DeveloperRoomHero";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatSocialHandle, profile } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

type FooterActionId =
  | "email"
  | "linkedin"
  | "github"
  | "x"
  | "instagram"
  | "top";

const FOOTER_SOCIALS = [
  {
    id: "linkedin",
    href: profile.linkedin,
    label: "LinkedIn",
    tooltip: `LinkedIn · ${formatSocialHandle(profile.linkedin, "linkedin")}`,
    hoverClass: "hover:text-[#0A66C2] dark:hover:text-[#3B9EFF]",
    icon: <FaLinkedinIn size={14.5} aria-hidden="true" />,
  },
  {
    id: "github",
    href: profile.github,
    label: "GitHub",
    tooltip: `GitHub · ${formatSocialHandle(profile.github, "github")}`,
    hoverClass: "hover:text-ink",
    icon: <SiGithub size={15} aria-hidden="true" />,
  },
  {
    id: "x",
    href: profile.x,
    label: "X",
    tooltip: `X · ${formatSocialHandle(profile.x, "x")}`,
    hoverClass: "hover:text-ink",
    icon: <FaXTwitter size={14} aria-hidden="true" />,
  },
  {
    id: "instagram",
    href: profile.instagram,
    label: "Instagram",
    tooltip: `Instagram · ${formatSocialHandle(profile.instagram, "instagram")}`,
    hoverClass: "hover:text-[#E4405F] dark:hover:text-[#F472B6]",
    icon: <SiInstagram size={14.5} aria-hidden="true" />,
  },
] as const;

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

function PixelCoffeeTableScene({
  variant = "home",
  brewCount,
  burstKey,
  lampOn,
  lampTugKey,
  reducedMotion,
  onBrew,
  onToggleLamp,
}: {
  variant?: RoomVariant;
  brewCount: number;
  burstKey: number;
  lampOn: boolean;
  lampTugKey: number;
  reducedMotion: boolean;
  onBrew: () => void;
  onToggleLamp: () => void;
}) {
  const mugControls = useAnimationControls();
  const chainControls = useAnimationControls();

  const isOffice = variant === "office";
  const isWorkbench = variant === "workbench";
  const isClassroom = variant === "classroom";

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

  useEffect(() => {
    if (lampTugKey === 0 || reducedMotion) return;
    void chainControls.start({
      y: [0, 2.2, 0],
      transition: { duration: 0.24, ease: EASE },
    });
  }, [lampTugKey, reducedMotion, chainControls]);

  const outlineClass = "fill-[#2b231e] dark:fill-[#4a3f37]";

  return (
    <div className="relative mx-auto w-full max-w-[384px] select-none">
      <svg
        viewBox="0 0 192 74"
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="block h-auto w-full overflow-visible [image-rendering:pixelated]"
      >
        <defs>
          <clipPath id="footer-mug-opening">
            <rect x="16" y="21" width="20" height="4" />
          </clipPath>
          <radialGradient id="footer-lamp-glow" cx="50%" cy="22%" r="65%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#f59e0b" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* === LAYER A: FLOOR CONTACT SHADOW (y = 70..73) === */}
        <rect
          x="16"
          y="71"
          width="160"
          height="2"
          className="fill-ink/[0.06] dark:fill-black/35"
        />
        <rect
          x="15"
          y="70"
          width="14"
          height="2"
          className="fill-ink/15 dark:fill-black/60"
        />
        <rect
          x="163"
          y="70"
          width="14"
          height="2"
          className="fill-ink/15 dark:fill-black/60"
        />

        {/* === LAYER B: PIXELATED TABLE (x = 6..186, baseline y = 48) === */}
        {/* Left & Right Legs */}
        <g>
          {/* Left leg (x = 18..25, y = 56..70) */}
          <rect x="18" y="56" width="8" height="14" className={outlineClass} />
          <rect
            x="19"
            y="56"
            width="6"
            height="13"
            className={
              isOffice
                ? "fill-[#94a3b8] dark:fill-[#1b1e26]"
                : "fill-[#8f6c4a] dark:fill-[#261d17]"
            }
          />
          <rect
            x="19"
            y="56"
            width="1"
            height="13"
            className={
              isOffice
                ? "fill-[#cbd5e1] dark:fill-[#2a2f3a]"
                : "fill-[#b68d65] dark:fill-[#3b2e24]"
            }
          />
          <rect
            x="24"
            y="56"
            width="1"
            height="13"
            className={
              isOffice
                ? "fill-[#64748b] dark:fill-[#11141a]"
                : "fill-[#755638] dark:fill-[#1a1410]"
            }
          />

          {/* Right leg (x = 166..174, y = 56..70) */}
          <rect x="166" y="56" width="8" height="14" className={outlineClass} />
          <rect
            x="167"
            y="56"
            width="6"
            height="13"
            className={
              isOffice
                ? "fill-[#94a3b8] dark:fill-[#1b1e26]"
                : "fill-[#8f6c4a] dark:fill-[#261d17]"
            }
          />
          <rect
            x="167"
            y="56"
            width="1"
            height="13"
            className={
              isOffice
                ? "fill-[#cbd5e1] dark:fill-[#2a2f3a]"
                : "fill-[#b68d65] dark:fill-[#3b2e24]"
            }
          />
          <rect
            x="172"
            y="56"
            width="1"
            height="13"
            className={
              isOffice
                ? "fill-[#64748b] dark:fill-[#11141a]"
                : "fill-[#755638] dark:fill-[#1a1410]"
            }
          />
        </g>

        {/* Underside recessed shadow bar */}
        <rect
          x="16"
          y="56"
          width="160"
          height="2"
          className={
            isOffice
              ? "fill-[#64748b] dark:fill-[#11141a]"
              : "fill-[#755638] dark:fill-[#1a1410]"
          }
        />
        <rect
          x="18"
          y="58"
          width="8"
          height="1"
          className={outlineClass}
        />
        <rect
          x="166"
          y="58"
          width="8"
          height="1"
          className={outlineClass}
        />

        {/* Tabletop outer outline */}
        <rect x="6" y="43" width="180" height="1" className={outlineClass} />
        <rect x="6" y="43" width="2" height="13" className={outlineClass} />
        <rect x="184" y="43" width="2" height="13" className={outlineClass} />
        <rect x="6" y="55" width="180" height="1" className={outlineClass} />

        {/* Tabletop top surface (y = 44..49) */}
        <rect
          x="8"
          y="44"
          width="176"
          height="5"
          className={
            isOffice
              ? "fill-[#cbd5e1] dark:fill-[#262a33]"
              : "fill-[#b68d65] dark:fill-[#3b2e24]"
          }
        />
        {/* Top bevel highlight */}
        <rect
          x="8"
          y="44"
          width="176"
          height="1"
          className={
            isOffice
              ? "fill-[#e2e8f0] dark:fill-[#383f4d]"
              : "fill-[#cfa982] dark:fill-[#4a3a2d]"
          }
        />
        {/* Subtle pixel surface grain / slate dashes */}
        <rect
          x="18"
          y="46"
          width="26"
          height="1"
          className={
            isOffice
              ? "fill-[#94a3b8]/45 dark:fill-[#1d212b]/80"
              : "fill-[#9c7753]/55 dark:fill-[#2e241c]/80"
          }
        />
        <rect
          x="122"
          y="46"
          width="30"
          height="1"
          className={
            isOffice
              ? "fill-[#94a3b8]/45 dark:fill-[#1d212b]/80"
              : "fill-[#9c7753]/55 dark:fill-[#2e241c]/80"
          }
        />
        <rect
          x="52"
          y="48"
          width="22"
          height="1"
          className={
            isOffice
              ? "fill-[#94a3b8]/45 dark:fill-[#1d212b]/80"
              : "fill-[#9c7753]/50 dark:fill-[#2e241c]/75"
          }
        />
        <rect
          x="148"
          y="48"
          width="24"
          height="1"
          className={
            isOffice
              ? "fill-[#94a3b8]/45 dark:fill-[#1d212b]/80"
              : "fill-[#9c7753]/50 dark:fill-[#2e241c]/75"
          }
        />

        {/* Tabletop front edge lip */}
        <rect
          x="8"
          y="49"
          width="176"
          height="1"
          className={
            isOffice
              ? "fill-[#64748b] dark:fill-[#11141a]"
              : "fill-[#755638] dark:fill-[#1a1410]"
          }
        />

        {/* Front tabletop apron (y = 50..55) */}
        <rect
          x="8"
          y="50"
          width="176"
          height="5"
          className={
            isOffice
              ? "fill-[#94a3b8] dark:fill-[#1d212b]"
              : "fill-[#9c7753] dark:fill-[#2e241c]"
          }
        />
        <rect
          x="8"
          y="50"
          width="176"
          height="1"
          className={
            isOffice
              ? "fill-[#cbd5e1]/60 dark:fill-[#262a33]"
              : "fill-[#b68d65]/75 dark:fill-[#3b2e24]"
          }
        />
        <rect
          x="28"
          y="52"
          width="38"
          height="1"
          className={
            isOffice
              ? "fill-[#64748b]/45 dark:fill-[#11141a]/65"
              : "fill-[#8f6c4a] dark:fill-[#261d17]"
          }
        />
        <rect
          x="114"
          y="52"
          width="42"
          height="1"
          className={
            isOffice
              ? "fill-[#64748b]/45 dark:fill-[#11141a]/65"
              : "fill-[#8f6c4a] dark:fill-[#261d17]"
          }
        />
        <rect
          x="8"
          y="54"
          width="176"
          height="1"
          className={
            isOffice
              ? "fill-[#64748b]/70 dark:fill-[#11141a]/85"
              : "fill-[#755638]/70 dark:fill-[#1a1410]/85"
          }
        />

        {/* === LAYER C: LEFT DESK COMPANIONS (flush on y = 48) === */}
        {isWorkbench ? (
          <g>
            {/* Maker Parts Bin (x = 15..32, y = 37..48) */}
            <rect
              x="15"
              y="47"
              width="17"
              height="2"
              className="fill-ink/15 dark:fill-black/45"
            />
            {/* Jumper wire tips peeking out of bin */}
            <rect x="18" y="37" width="2" height="4" fill="#f59e0b" />
            <rect x="22" y="36" width="2" height="5" fill="#10b981" />
            <rect x="26" y="38" width="2" height="3" fill="#60a5fa" />
            {/* Outlined slate bin body */}
            <rect x="15" y="40" width="17" height="8" className={outlineClass} />
            <rect
              x="16"
              y="41"
              width="15"
              height="6"
              className="fill-[#64748b] dark:fill-[#333a47]"
            />
            <rect
              x="16"
              y="45"
              width="15"
              height="2"
              className="fill-[#475569] dark:fill-[#232833]"
            />
            {/* White label strip */}
            <rect x="19" y="42" width="9" height="2" fill="#e2e8f0" />
            <rect x="20" y="43" width="5" height="1" fill="#64748b" />

            {/* Breadboard with Blinking Green LED (x = 36..66, y = 39..48) */}
            <rect
              x="36"
              y="47"
              width="30"
              height="2"
              className="fill-ink/15 dark:fill-black/45"
            />
            {/* Blinking green LED & component leads */}
            <rect
              x="40"
              y="39"
              width="2"
              height="2"
              fill="#10b981"
              className={reducedMotion ? undefined : "dev-cursor"}
            />
            <rect x="40" y="41" width="2" height="1" fill="#6ee7b7" />
            {/* Amber jumper wire arc */}
            <rect x="46" y="40" width="7" height="1" fill="#f59e0b" />
            <rect x="46" y="41" width="1" height="1" fill="#f59e0b" />
            <rect x="52" y="41" width="1" height="1" fill="#f59e0b" />
            {/* Breadboard body */}
            <rect x="36" y="42" width="30" height="6" className={outlineClass} />
            <rect
              x="37"
              y="43"
              width="28"
              height="3"
              className="fill-[#f1f5f9] dark:fill-[#cbd5e1]"
            />
            <rect
              x="37"
              y="46"
              width="28"
              height="1"
              className="fill-[#cbd5e1] dark:fill-[#94a3b8]"
            />
            {/* Power rails */}
            <rect x="38" y="43" width="26" height="1" fill="#ef4444" fillOpacity="0.7" />
            <rect x="38" y="45" width="26" height="1" fill="#3b82f6" fillOpacity="0.7" />
            {/* Dark IC chip */}
            <rect x="48" y="43" width="8" height="3" fill="#1c1917" />
            <rect x="49" y="44" width="1" height="1" fill="#94a3b8" />
          </g>
        ) : isOffice ? (
          <g>
            {/* Office ID Badge & Lanyard (x = 16..34, y = 40..48) */}
            <rect
              x="16"
              y="47"
              width="18"
              height="2"
              className="fill-ink/15 dark:fill-black/45"
            />
            {/* Lanyard cord */}
            <rect
              x="21"
              y="40"
              width="2"
              height="2"
              className="fill-[#007f37] dark:fill-[#14532d]"
            />
            <rect
              x="23"
              y="39"
              width="4"
              height="1"
              className="fill-[#007f37] dark:fill-[#14532d]"
            />
            <rect
              x="27"
              y="40"
              width="2"
              height="2"
              className="fill-[#007f37] dark:fill-[#14532d]"
            />
            {/* Employee ID card */}
            <rect x="16" y="41" width="18" height="7" className={outlineClass} />
            <rect
              x="17"
              y="42"
              width="16"
              height="5"
              className="fill-[#f8fafc] dark:fill-[#cbd5e1]"
            />
            {/* Wilcon green header band */}
            <rect
              x="17"
              y="42"
              width="16"
              height="1"
              className="fill-[#007f37] dark:fill-[#1cce79]"
            />
            {/* Avatar & ID lines */}
            <rect
              x="18"
              y="44"
              width="3"
              height="2"
              className="fill-[#e2e8f0] dark:fill-[#94a3b8]"
            />
            <rect x="23" y="44" width="8" height="1" fill="#64748b" />
            <rect x="23" y="46" width="5" height="1" fill="#94a3b8" />

            {/* Sprint Sticky-Note Pad & Gel Pen (x = 39..64, y = 40..48) */}
            <rect
              x="39"
              y="47"
              width="25"
              height="2"
              className="fill-ink/15 dark:fill-black/45"
            />
            {/* Gel pen resting on top */}
            <rect x="42" y="40" width="16" height="2" fill="#1e293b" />
            <rect x="45" y="40" width="4" height="1" fill="#cbd5e1" />
            <rect x="58" y="40" width="2" height="1" fill="#cbd5e1" />
            {/* Stacked sticky notes */}
            <rect x="39" y="42" width="22" height="6" className={outlineClass} />
            <rect
              x="40"
              y="43"
              width="20"
              height="2"
              className="fill-[#fde68a] dark:fill-[#b48a38]"
            />
            <rect
              x="40"
              y="45"
              width="20"
              height="2"
              className="fill-[#f59e0b] dark:fill-[#78581f]"
            />
            {/* Task lines + green done dot */}
            <rect x="42" y="43" width="2" height="1" fill="#10b981" />
            <rect x="45" y="43" width="10" height="1" fill="#92400e" fillOpacity="0.65" />
            <rect x="42" y="46" width="13" height="1" fill="#92400e" fillOpacity="0.45" />
          </g>
        ) : isClassroom ? (
          <g>
            {/* Stacked Engineering Textbooks (x = 15..44, y = 34..48) */}
            <rect
              x="15"
              y="47"
              width="29"
              height="2"
              className="fill-ink/15 dark:fill-black/45"
            />
            {/* Bottom navy/cobalt hardcover book */}
            <rect x="15" y="42" width="29" height="6" className={outlineClass} />
            <rect x="16" y="43" width="27" height="1" fill="#1d4ed8" />
            <rect x="16" y="43" width="3" height="4" fill="#1e3a8a" />
            <rect
              x="19"
              y="44"
              width="24"
              height="3"
              className="fill-[#f5f0e8] dark:fill-[#c9bfb2]"
            />
            <rect
              x="19"
              y="45"
              width="24"
              height="1"
              className="fill-[#dfd5c6] dark:fill-[#a69d93]"
            />

            {/* Top slightly offset terracotta book */}
            <rect x="18" y="36" width="24" height="6" className={outlineClass} />
            <rect x="19" y="37" width="22" height="2" fill="#c2593f" />
            <rect x="19" y="37" width="3" height="4" fill="#9a4430" />
            <rect
              x="22"
              y="39"
              width="19"
              height="2"
              className="fill-[#f5f0e8] dark:fill-[#c9bfb2]"
            />
            {/* Golden honor ribbon bookmark */}
            <rect x="26" y="39" width="2" height="5" fill="#fbbf24" />
            <rect x="26" y="43" width="1" height="1" fill="#d97706" />

            {/* Classroom Pencil Cup (x = 48..62, y = 34..48) */}
            <rect
              x="48"
              y="47"
              width="14"
              height="2"
              className="fill-ink/15 dark:fill-black/45"
            />
            {/* Pencils, red pen & wooden ruler */}
            <rect x="51" y="34" width="2" height="7" fill="#fbbf24" />
            <rect x="51" y="34" width="2" height="1" fill="#e2a09a" />
            <rect x="54" y="35" width="2" height="6" fill="#ef4444" />
            <rect x="57" y="33" width="3" height="8" fill="#d4a459" />
            <rect x="58" y="35" width="1" height="1" fill="#755638" />
            <rect x="58" y="37" width="1" height="1" fill="#755638" />
            {/* Outlined slate pencil cup */}
            <rect x="49" y="40" width="12" height="8" className={outlineClass} />
            <rect
              x="50"
              y="41"
              width="10"
              height="6"
              className="fill-[#64748b] dark:fill-[#363d4a]"
            />
            <rect
              x="50"
              y="41"
              width="2"
              height="6"
              className="fill-[#94a3b8] dark:fill-[#4b5563]"
            />
            <rect
              x="57"
              y="41"
              width="3"
              height="6"
              className="fill-[#475569] dark:fill-[#252a34]"
            />
          </g>
        ) : (
          <>
        {/* Terracotta Potted Plant (x = 15..35, y = 24..48) */}
        <g>
          {/* Contact shadow */}
          <rect
            x="17"
            y="47"
            width="16"
            height="2"
            className="fill-ink/15 dark:fill-black/45"
          />

          {/* Layered pixel foliage / succulent leaves */}
          {/* Back/dark leaves */}
          <rect
            x="23"
            y="24"
            width="4"
            height="5"
            className="fill-[#4d8b55] dark:fill-[#2d5a35]"
          />
          <rect
            x="17"
            y="28"
            width="5"
            height="5"
            className="fill-[#4d8b55] dark:fill-[#2d5a35]"
          />
          <rect
            x="28"
            y="28"
            width="5"
            height="5"
            className="fill-[#4d8b55] dark:fill-[#2d5a35]"
          />
          <rect
            x="19"
            y="32"
            width="12"
            height="5"
            className="fill-[#4d8b55] dark:fill-[#2d5a35]"
          />
          {/* Mid foliage */}
          <rect
            x="24"
            y="25"
            width="2"
            height="11"
            className="fill-[#5ea366] dark:fill-[#3b7544]"
          />
          <rect
            x="18"
            y="29"
            width="4"
            height="3"
            className="fill-[#5ea366] dark:fill-[#3b7544]"
          />
          <rect
            x="28"
            y="29"
            width="4"
            height="3"
            className="fill-[#5ea366] dark:fill-[#3b7544]"
          />
          <rect
            x="21"
            y="31"
            width="8"
            height="5"
            className="fill-[#5ea366] dark:fill-[#3b7544]"
          />
          {/* Light pixel leaf tips */}
          <rect
            x="24"
            y="25"
            width="1"
            height="2"
            className="fill-[#7bbf7a] dark:fill-[#4f9458]"
          />
          <rect
            x="19"
            y="29"
            width="2"
            height="1"
            className="fill-[#7bbf7a] dark:fill-[#4f9458]"
          />
          <rect
            x="28"
            y="29"
            width="2"
            height="1"
            className="fill-[#7bbf7a] dark:fill-[#4f9458]"
          />
          <rect
            x="22"
            y="32"
            width="2"
            height="2"
            className="fill-[#7bbf7a] dark:fill-[#4f9458]"
          />
          {/* Tiny sprout side leaf */}
          <rect
            x="16"
            y="30"
            width="2"
            height="2"
            className="fill-[#5ea366] dark:fill-[#3b7544]"
          />
          <rect
            x="32"
            y="30"
            width="2"
            height="2"
            className="fill-[#5ea366] dark:fill-[#3b7544]"
          />

          {/* Terracotta pot rim (x = 16..34, y = 36..40) */}
          <rect x="16" y="36" width="18" height="4" className={outlineClass} />
          <rect
            x="17"
            y="37"
            width="16"
            height="2"
            className="fill-[#d4885c] dark:fill-[#784b32]"
          />
          <rect
            x="18"
            y="37"
            width="14"
            height="1"
            className="fill-[#473326] dark:fill-[#1f1611]"
          />
          {/* Pot body (x = 18..32, y = 40..48) */}
          <rect x="18" y="40" width="14" height="8" className={outlineClass} />
          <rect
            x="19"
            y="40"
            width="12"
            height="7"
            className="fill-[#d4885c] dark:fill-[#784b32]"
          />
          {/* Left pot highlight */}
          <rect
            x="19"
            y="40"
            width="2"
            height="6"
            className="fill-[#e09d75] dark:fill-[#8f5b3d]"
          />
          {/* Right pot shadow */}
          <rect
            x="28"
            y="40"
            width="3"
            height="7"
            className="fill-[#b56b43] dark:fill-[#5e3a25]"
          />
          <rect
            x="19"
            y="40"
            width="12"
            height="1"
            className="fill-[#b56b43] dark:fill-[#5e3a25]"
          />
        </g>

        {/* Closed Pixel Notebook & Pencil (x = 39..65, y = 39..48) */}
        <g>
          {/* Contact shadow */}
          <rect
            x="39"
            y="47"
            width="26"
            height="2"
            className="fill-ink/15 dark:fill-black/45"
          />
          {/* Notebook outer outline */}
          <rect x="39" y="41" width="26" height="7" className={outlineClass} />
          {/* Hardcover top & spine */}
          <rect
            x="40"
            y="42"
            width="24"
            height="2"
            className="fill-[#5c7d99] dark:fill-[#354b60]"
          />
          <rect
            x="40"
            y="42"
            width="2"
            height="5"
            className="fill-[#47657d] dark:fill-[#27384a]"
          />
          {/* Cream page block edge */}
          <rect
            x="42"
            y="44"
            width="22"
            height="3"
            className="fill-[#f5f0e8] dark:fill-[#c9bfb2]"
          />
          <rect
            x="42"
            y="45"
            width="22"
            height="1"
            className="fill-[#dfd5c6] dark:fill-[#a69d93]"
          />
          {/* Tiny red-terracotta bookmark ribbon */}
          <rect x="46" y="44" width="2" height="4" fill="#c2593f" />
          <rect x="46" y="47" width="1" height="1" fill="#9a4430" />
          {/* Pixel pencil resting across top edge */}
          <rect x="43" y="39" width="2" height="2" fill="#e2a09a" />
          <rect x="45" y="39" width="1" height="2" fill="#c9bfb2" />
          <rect x="46" y="39" width="13" height="2" fill="#d4a459" />
          <rect x="46" y="39" width="13" height="1" fill="#e3bc78" />
          <rect x="59" y="39" width="2" height="2" fill="#dfd5c6" />
          <rect x="61" y="40" width="1" height="1" fill="#2b231e" />
        </g>
          </>
        )}

        {/* === LAYER D: CENTER COASTER & INTERACTIVE COFFEE MUG === */}
        {/* Woven cork/linen pixel coaster (x = 76..116, y = 45..49) */}
        <g>
          <rect
            x="76"
            y="46"
            width="40"
            height="3"
            className="fill-ink/12 dark:fill-black/45"
          />
          <rect x="76" y="45" width="40" height="3" className={outlineClass} />
          <rect
            x="77"
            y="46"
            width="38"
            height="1"
            className="fill-[#d4b690] dark:fill-[#524235]"
          />
          {/* Subtle woven texture dashes */}
          <rect
            x="80"
            y="46"
            width="4"
            height="1"
            className="fill-[#9c7e5b] dark:fill-[#382c23]"
          />
          <rect
            x="88"
            y="46"
            width="4"
            height="1"
            className="fill-[#9c7e5b] dark:fill-[#382c23]"
          />
          <rect
            x="100"
            y="46"
            width="4"
            height="1"
            className="fill-[#9c7e5b] dark:fill-[#382c23]"
          />
          <rect
            x="108"
            y="46"
            width="4"
            height="1"
            className="fill-[#9c7e5b] dark:fill-[#382c23]"
          />
        </g>

        {/* Interactive Coffee Mug (centered at x = 96 via translate(70, 0)) */}
        <g transform="translate(70, 0)">
          <motion.g
            animate={mugControls}
            style={{ transformOrigin: "26px 46px" }}
          >
            {/* Subtle saucer contact shadow on coaster */}
            <rect
              x="10"
              y="47"
              width="32"
              height="1"
              className="fill-ink/15 dark:fill-black/50"
            />

            {/* === PIXEL SAUCER (centered on x=26) === */}
            <rect x="8" y="42" width="36" height="2" className={outlineClass} />
            <rect x="8" y="44" width="36" height="2" className={outlineClass} />
            <rect
              x="12"
              y="46"
              width="28"
              height="2"
              className={outlineClass}
            />
            {/* Saucer ceramic body */}
            <rect
              x="10"
              y="43"
              width="32"
              height="2"
              className="fill-[#f3ece1] dark:fill-[#63564c]"
            />
            <rect
              x="12"
              y="45"
              width="28"
              height="1"
              className="fill-[#dfd5c6] dark:fill-[#4d423a]"
            />

            {/* === PIXEL MUG HANDLE (true transparent hole, clean inner outline) === */}
            {/* Outer handle outline */}
            <rect x="38" y="24" width="8" height="2" className={outlineClass} />
            <rect
              x="44"
              y="26"
              width="2"
              height="11"
              className={outlineClass}
            />
            <rect x="38" y="37" width="8" height="2" className={outlineClass} />
            {/* Inner handle outline */}
            <rect x="38" y="28" width="4" height="1" className={outlineClass} />
            <rect x="41" y="28" width="1" height="7" className={outlineClass} />
            <rect x="38" y="34" width="4" height="1" className={outlineClass} />
            {/* Handle ceramic fill */}
            <rect
              x="38"
              y="26"
              width="6"
              height="2"
              className="fill-[#efe7da] dark:fill-[#d6cbbd]"
            />
            <rect
              x="42"
              y="26"
              width="2"
              height="11"
              className="fill-[#d7ccbc] dark:fill-[#b3a696]"
            />
            <rect
              x="38"
              y="35"
              width="6"
              height="2"
              className="fill-[#cfc2b0] dark:fill-[#9c8f80]"
            />

            {/* === PIXEL MUG OUTER OUTLINE (centered on x=26: x=12..40) === */}
            <rect
              x="14"
              y="19"
              width="24"
              height="2"
              className={outlineClass}
            />
            <rect
              x="12"
              y="21"
              width="2"
              height="20"
              className={outlineClass}
            />
            <rect
              x="38"
              y="21"
              width="2"
              height="20"
              className={outlineClass}
            />
            <rect
              x="14"
              y="41"
              width="24"
              height="2"
              className={outlineClass}
            />
            <rect
              x="16"
              y="43"
              width="20"
              height="2"
              className={outlineClass}
            />

            {/* === MUG CERAMIC BODY (Pixel Shaded) === */}
            <rect
              x="14"
              y="21"
              width="24"
              height="20"
              className="fill-[#f7f1e7] dark:fill-[#e2d9cb]"
            />
            <rect
              x="16"
              y="41"
              width="20"
              height="2"
              className="fill-[#d7ccbc] dark:fill-[#b5a998]"
            />
            {/* Left specular highlight */}
            <rect
              x="15"
              y="27"
              width="2"
              height="12"
              className="fill-white/90 dark:fill-white/30"
            />
            <rect
              x="17"
              y="29"
              width="1"
              height="8"
              className="fill-white/55 dark:fill-white/15"
            />
            {/* Right cylindrical pixel shading */}
            <rect
              x="34"
              y="26"
              width="4"
              height="15"
              className="fill-[#e2d8c9] dark:fill-[#c4b9a8]"
            />
            <rect
              x="36"
              y="26"
              width="2"
              height="15"
              className="fill-[#cfc3b2] dark:fill-[#a89c8b]"
            />

            {/* === MUG OPENING & CLIPPED LAYERED COFFEE === */}
            <rect
              x="16"
              y="21"
              width="20"
              height="4"
              className="fill-[#3b2518] dark:fill-[#24150d]"
            />
            <g clipPath="url(#footer-mug-opening)">
              <motion.g
                initial={false}
                animate={{ y: coffeeOffsetY }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.3, ease: EASE }
                }
              >
                <rect x="16" y="21" width="20" height="5" fill="#5c3924" />
                <rect x="17" y="21" width="18" height="2" fill="#a87042" />
                <rect x="19" y="21" width="6" height="1" fill="#e8c79e" />
                <rect x="27" y="22" width="4" height="1" fill="#d9ad7c" />
              </motion.g>
            </g>
            {/* Lower rim lip */}
            <rect
              x="14"
              y="25"
              width="24"
              height="2"
              className="fill-[#e6ddd0] dark:fill-[#cfc4b4]"
            />
            <rect
              x="16"
              y="25"
              width="20"
              height="1"
              className="fill-[#2b231e]/25 dark:fill-[#0c0a09]/35"
            />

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
          </motion.g>
        </g>

        {/* === LAYER E: RIGHT CLICKABLE PIXEL DESK LAMP (x = 136..176, resting on y = 48) === */}
        <g>
          {/* Contact shadow under lamp base */}
          <rect
            x="151"
            y="47"
            width="22"
            height="2"
            className="fill-ink/15 dark:fill-black/45"
          />

          {/* Weighted bronze/charcoal pixel base (x = 152..172, y = 44..48) */}
          <rect x="152" y="45" width="20" height="3" className={outlineClass} />
          <rect x="155" y="43" width="14" height="3" className={outlineClass} />
          <rect
            x="153"
            y="46"
            width="18"
            height="1"
            className="fill-[#4d433b] dark:fill-[#332c27]"
          />
          <rect
            x="156"
            y="44"
            width="12"
            height="1"
            className="fill-[#6e5f52] dark:fill-[#4a3f37]"
          />
          <rect
            x="157"
            y="44"
            width="4"
            height="1"
            className="fill-[#8f7c6b] dark:fill-[#5e5147]"
          />

          {/* Articulated vertical arm (x = 160..163, y = 24..44) */}
          <rect x="160" y="24" width="4" height="20" className={outlineClass} />
          <rect
            x="161"
            y="24"
            width="2"
            height="19"
            className="fill-[#5c5046] dark:fill-[#3d352e]"
          />
          <rect
            x="161"
            y="24"
            width="1"
            height="19"
            className="fill-[#7d6e61] dark:fill-[#544940]"
          />

          {/* Upper angled arm reaching left (x = 148..162, y = 20..24) */}
          <rect x="148" y="20" width="14" height="4" className={outlineClass} />
          <rect
            x="149"
            y="21"
            width="12"
            height="2"
            className="fill-[#5c5046] dark:fill-[#3d352e]"
          />
          <rect
            x="149"
            y="21"
            width="12"
            height="1"
            className="fill-[#7d6e61] dark:fill-[#544940]"
          />

          {/* Brass joint */}
          <rect x="159" y="22" width="5" height="4" className={outlineClass} />
          <rect x="160" y="23" width="3" height="2" fill="#d4a459" />
          <rect x="160" y="23" width="1" height="1" fill="#e3bc78" />

          {/* Pull-chain (tugs down briefly on toggle) */}
          <motion.g animate={chainControls}>
            <rect
              x="152"
              y="29"
              width="1"
              height="6"
              className="fill-[#8f7c6b] dark:fill-[#6b5d52]"
            />
            <rect x="151" y="34" width="3" height="2" className={outlineClass} />
            <rect x="152" y="35" width="1" height="1" fill="#d4a459" />
          </motion.g>

          {/* Vintage brass/amber lamp shade (x = 138..154, y = 20..29) */}
          <rect x="142" y="19" width="8" height="2" className={outlineClass} />
          <rect x="140" y="21" width="12" height="3" className={outlineClass} />
          <rect x="138" y="24" width="16" height="5" className={outlineClass} />
          {/* Shade body fill */}
          <rect
            x="143"
            y="20"
            width="6"
            height="1"
            className="fill-[#c9964c] dark:fill-[#8c6630]"
          />
          <rect
            x="141"
            y="22"
            width="10"
            height="2"
            className="fill-[#c9964c] dark:fill-[#8c6630]"
          />
          <rect
            x="139"
            y="25"
            width="14"
            height="3"
            className="fill-[#c9964c] dark:fill-[#8c6630]"
          />
          {/* Left shade highlight */}
          <rect
            x="141"
            y="22"
            width="3"
            height="2"
            className="fill-[#e3bc78] dark:fill-[#b88a44]"
          />
          <rect
            x="139"
            y="25"
            width="4"
            height="3"
            className="fill-[#e3bc78] dark:fill-[#b88a44]"
          />
          {/* Right shade shadow */}
          <rect
            x="149"
            y="22"
            width="2"
            height="2"
            className="fill-[#8f652c] dark:fill-[#5e421d]"
          />
          <rect
            x="149"
            y="25"
            width="4"
            height="3"
            className="fill-[#8f652c] dark:fill-[#5e421d]"
          />

          {/* Bulb pixels under shade (x = 142..149, y = 29..31) */}
          <rect
            x="142"
            y="29"
            width="8"
            height="2"
            className={
              lampOn
                ? "fill-[#fef3c7]"
                : "fill-[#a69d93] dark:fill-[#57534e]"
            }
          />
          <rect
            x="143"
            y="29"
            width="6"
            height="1"
            className={
              lampOn
                ? "fill-[#fde68a]"
                : "fill-[#c9bfb2] dark:fill-[#6b645c]"
            }
          />
        </g>

        {/* === LAYER F: WARM LAMP GLOW OVERLAY === */}
        <g
          className={`pointer-events-none ${
            reducedMotion ? "" : "transition-opacity duration-300"
          } ${lampOn ? "opacity-[0.38] dark:opacity-[0.78]" : "opacity-0"}`}
        >
          <polygon
            points="140,30 151,30 174,49 92,49"
            fill="url(#footer-lamp-glow)"
          />
          <ellipse
            cx="146"
            cy="30"
            rx="16"
            ry="10"
            fill="url(#footer-lamp-glow)"
            opacity="0.55"
          />
          <rect
            x="104"
            y="44"
            width="72"
            height="1"
            fill="#fde68a"
            opacity="0.65"
          />
        </g>
      </svg>

      {/* Accessible hit target: Coffee Mug */}
      <button
        type="button"
        onClick={onBrew}
        aria-label={
          brewCount === 0
            ? "Refill the developer's coffee mug"
            : `Refill coffee mug (${brewCount} ${brewCount === 1 ? "cup" : "cups"} brewed)`
        }
        className="absolute left-[36.5%] top-[8%] h-[62%] w-[29%] cursor-pointer rounded-xl border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      />

      {/* Accessible hit target: Desk Lamp */}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={onToggleLamp}
            aria-pressed={lampOn}
            aria-label={
              lampOn
                ? "Turn off the pixel desk lamp"
                : "Turn on the pixel desk lamp"
            }
            className="absolute left-[70%] top-[20%] h-[50%] w-[23%] cursor-pointer rounded-xl border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={6}>
          {lampOn ? "Turn lamp off" : "Turn lamp on"}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

export default function LandingFooter({
  variant = "home",
  showQuote = true,
  showTabletop = true,
}: {
  variant?: RoomVariant;
  showQuote?: boolean;
  showTabletop?: boolean;
}) {
  const [brewCount, setBrewCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [lampOn, setLampOn] = useState(true);
  const [lampTugKey, setLampTugKey] = useState(0);
  const [hoveredAction, setHoveredAction] = useState<FooterActionId | null>(
    null
  );
  const [copied, setCopied] = useState(false);
  const [publicStats, setPublicStats] = useState<{
    totalViews: number;
    totalCups: number;
  } | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { play } = useSound();

  useEffect(() => {
    let cancelled = false;
    if (showTabletop) {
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
    }

    return () => {
      cancelled = true;
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [showTabletop]);

  function handleActionEnter(id: FooterActionId, pitch: number) {
    setHoveredAction(id);
    play("tick", pitch);
  }

  function handleToggleLamp() {
    const next = !lampOn;
    setLampOn(next);
    setLampTugKey((k) => k + 1);
    play("toggle", !next);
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

  const footerClass = !showTabletop
    ? "mt-auto flex flex-col items-center px-5 pb-12 pt-10 text-center sm:px-6 sm:pb-14"
    : !showQuote
      ? "mt-10 flex flex-col items-center px-5 pb-14 pt-6 text-center sm:px-6 sm:pb-16"
      : "mt-14 flex flex-col items-center px-5 pb-14 pt-8 text-center sm:px-6 sm:pb-16";

  return (
    <footer className={footerClass}>
      {/* Quote */}
      {showQuote && (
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
      )}

      {/* Cozy Pixel Tabletop Vignette */}
      {showTabletop && (
        <div
          className={`${showQuote ? "mt-6" : "mt-0"} flex w-full flex-col items-center`}
        >
          <PixelCoffeeTableScene
            variant={variant}
            brewCount={brewCount}
            burstKey={burstKey}
            lampOn={lampOn}
            lampTugKey={lampTugKey}
            reducedMotion={Boolean(reducedMotion)}
            onBrew={handleBrew}
            onToggleLamp={handleToggleLamp}
          />

          <div
            aria-live="polite"
            aria-atomic="true"
            className="mt-2 min-h-[20px]"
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
            <p className="mt-1 m-0 font-mono text-[11px] text-muted/85 tabular-nums">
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
      )}

      {/* Unified Tactile Icon Dock Pill + Back to Top */}
      <div
        className={`${showTabletop ? "mt-5" : "mt-0"} inline-flex items-center gap-0.5 rounded-full border border-line bg-paper/90 p-1 shadow-[0_1px_2px_rgba(28,25,23,0.04),0_4px_12px_-6px_rgba(28,25,23,0.07)] dark:bg-surface/75 dark:shadow-[0_1px_2px_rgba(0,0,0,0.45),0_4px_12px_-6px_rgba(0,0,0,0.45)]`}
      >
        <nav aria-label="Elsewhere" className="flex items-center gap-0.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => handleActionEnter("email", 0)}
                onMouseLeave={() => setHoveredAction(null)}
                onFocus={() => handleActionEnter("email", 0)}
                onBlur={() => setHoveredAction(null)}
                aria-label={`Copy email address ${profile.email}`}
                className={`grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border-0 transition-colors active:scale-95 motion-reduce:transition-none sm:h-9 sm:w-9 ${
                  copied
                    ? "bg-soft/70 text-status"
                    : "bg-transparent text-muted hover:bg-soft hover:text-[#EA4335] dark:hover:text-[#F87171]"
                }`}
              >
                <motion.span
                  className="inline-flex items-center justify-center"
                  animate={
                    hoveredAction === "email" && !reducedMotion
                      ? { y: [0, -1.5, 0], scale: [1, 1.1, 1] }
                      : { y: 0, scale: 1 }
                  }
                  transition={{ duration: 0.34, ease: EASE }}
                >
                  {copied ? (
                    <Check size={15} strokeWidth={2.1} aria-hidden="true" />
                  ) : (
                    <Mail size={15} strokeWidth={1.85} aria-hidden="true" />
                  )}
                </motion.span>
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={8}>
              {copied ? "Copied!" : `Copy ${profile.email}`}
            </TooltipContent>
          </Tooltip>

          {FOOTER_SOCIALS.map((item, idx) => (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} (opens in a new tab)`}
                  onMouseEnter={() => handleActionEnter(item.id, idx + 1)}
                  onMouseLeave={() => setHoveredAction(null)}
                  onFocus={() => handleActionEnter(item.id, idx + 1)}
                  onBlur={() => setHoveredAction(null)}
                  onClick={() => play("click")}
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft ${item.hoverClass} active:scale-95 motion-reduce:transition-none sm:h-9 sm:w-9`}
                >
                  <motion.span
                    className="inline-flex items-center justify-center"
                    animate={
                      hoveredAction === item.id && !reducedMotion
                        ? { y: [0, -1.5, 0], scale: [1, 1.1, 1] }
                        : { y: 0, scale: 1 }
                    }
                    transition={{ duration: 0.34, ease: EASE }}
                  >
                    {item.icon}
                  </motion.span>
                </a>
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={8}>
                {item.tooltip}
              </TooltipContent>
            </Tooltip>
          ))}
        </nav>

        <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-line" />

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={handleScrollTop}
              onMouseEnter={() => handleActionEnter("top", 5)}
              onMouseLeave={() => setHoveredAction(null)}
              onFocus={() => handleActionEnter("top", 5)}
              onBlur={() => setHoveredAction(null)}
              aria-label="Back to top"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-muted transition-colors hover:bg-soft hover:text-ink active:scale-95 motion-reduce:transition-none sm:h-9 sm:w-9"
            >
              <motion.span
                className="inline-flex items-center justify-center"
                animate={
                  hoveredAction === "top" && !reducedMotion
                    ? { y: [0, -2.5, 0] }
                    : { y: 0 }
                }
                transition={{ duration: 0.34, ease: EASE }}
              >
                <ArrowUp size={15} strokeWidth={1.85} aria-hidden="true" />
              </motion.span>
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={8}>
            Back to top
          </TooltipContent>
        </Tooltip>
      </div>

      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${profile.email} to clipboard` : ""}
      </span>
    </footer>
  );
}
