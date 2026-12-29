"use client";

import { useState } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { useSound } from "@/components/SoundProvider";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatSocialHandle, profile } from "@/data/portfolio";

function DrawnUnderline() {
  return (
    <svg
      viewBox="0 0 200 10"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[2px] left-0 h-[6px] w-full overflow-visible"
    >
      <path
        d="M2 6.5 C 34 2.5, 68 8.2, 104 4.8 C 138 1.8, 168 7.2, 198 4.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className="drawn-underline-path"
      />
    </svg>
  );
}

export default function BioSocialLine() {
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();
  const { play } = useSound();

  const githubBodyControls = useAnimation();
  const githubTailControls = useAnimation();
  const linkedinPathControls = useAnimation();
  const xControls = useAnimation();
  const mailFlapControls = useAnimation();

  function triggerGithub() {
    play("brush");
    if (reducedMotion) return;
    void githubBodyControls.start({
      pathLength: [0.2, 1],
      opacity: [0.5, 1],
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    });
    void githubTailControls.start({
      rotate: [0, -16, 14, -10, 6, 0],
      transition: { duration: 0.55, ease: "easeInOut" },
    });
  }

  function triggerLinkedin() {
    play("brush");
    if (reducedMotion) return;
    void linkedinPathControls.start({
      pathLength: [0.15, 1],
      opacity: [0.4, 1],
      scale: [0.92, 1.08, 1],
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    });
  }

  function triggerX() {
    play("brush");
    if (reducedMotion) return;
    void xControls.start({
      pathLength: [0.15, 1],
      scale: [0.9, 1.1, 1],
      transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
    });
  }

  function triggerMail() {
    play("brush");
    if (reducedMotion) return;
    void mailFlapControls.start({
      y: [0, -1.6, 0],
      scaleY: [1, 0.85, 1],
      transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
    });
  }

  async function handleCopyEmail() {
    play("success");
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: profile.email,
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <p className="m-0 font-normal text-muted">
      I push my projects to{" "}
      <Tooltip delayDuration={380}>
        <TooltipTrigger asChild>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={triggerGithub}
            onFocus={triggerGithub}
            onClick={() => play("click")}
            className="group relative inline-flex items-center gap-1.5 pb-[2px] align-baseline font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors sm:no-underline"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="inline-block shrink-0 translate-y-[2px] text-ink"
            >
              <motion.path
                animate={githubBodyControls}
                d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
              />
              <motion.path
                animate={githubTailControls}
                style={{ transformOrigin: "9px 18px" }}
                d="M9 18c-4.51 2-5-2-7-2"
              />
            </svg>
            <span className="relative inline-block">
              GitHub
              <DrawnUnderline />
            </span>
          </a>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={6}>
          {formatSocialHandle(profile.github, "github")}
        </TooltipContent>
      </Tooltip>
      , connect with me at{" "}
      <Tooltip delayDuration={380}>
        <TooltipTrigger asChild>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={triggerLinkedin}
            onFocus={triggerLinkedin}
            onClick={() => play("click")}
            className="group relative inline-flex items-center gap-1.5 pb-[2px] align-baseline font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-[#0A66C2] dark:hover:text-[#3B9EFF] sm:no-underline"
          >
            <motion.svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              animate={linkedinPathControls}
              className="inline-block shrink-0 translate-y-[2px] text-[#0A66C2] dark:text-[#3B9EFF]"
            >
              <motion.path
                animate={linkedinPathControls}
                d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
              />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </motion.svg>
            <span className="relative inline-block">
              LinkedIn
              <DrawnUnderline />
            </span>
          </a>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={6}>
          {formatSocialHandle(profile.linkedin, "linkedin")}
        </TooltipContent>
      </Tooltip>{" "}
      or{" "}
      <Tooltip delayDuration={380}>
        <TooltipTrigger asChild>
          <a
            href={profile.x}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={triggerX}
            onFocus={triggerX}
            onClick={() => play("click")}
            className="group relative inline-flex items-center gap-1.5 pb-[2px] align-baseline font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors sm:no-underline"
          >
            <motion.svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              animate={xControls}
              className="inline-block shrink-0 translate-y-[2px] text-ink"
            >
              <motion.path animate={xControls} d="M4 4l16 16" />
              <motion.path animate={xControls} d="M20 4L4 20" />
            </motion.svg>
            <span className="relative inline-block">
              X (formerly Twitter)
              <DrawnUnderline />
            </span>
          </a>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={6}>
          {formatSocialHandle(profile.x, "x")}
        </TooltipContent>
      </Tooltip>
      , or email me at{" "}
      <Tooltip delayDuration={380}>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={handleCopyEmail}
            onMouseEnter={triggerMail}
            onFocus={triggerMail}
            aria-label={`Copy email address ${profile.email}`}
            className={`group relative inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 pb-[2px] align-baseline font-medium underline decoration-ink/30 underline-offset-4 transition-colors sm:no-underline ${
              copied
                ? "text-status"
                : "text-ink hover:text-[#EA4335] dark:hover:text-[#F87171]"
            }`}
          >
            {copied ? (
              <Check
                size={14}
                aria-hidden="true"
                className="inline-block shrink-0 translate-y-[2px] text-status"
              />
            ) : (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="inline-block shrink-0 translate-y-[2px] text-[#EA4335] dark:text-[#F87171]"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <motion.path
                  animate={mailFlapControls}
                  d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
                />
              </svg>
            )}
            <span className="relative inline-block">
              {copied ? "Copied!" : profile.email}
              <DrawnUnderline />
            </span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={6}>
          {copied ? "Copied!" : "Click to copy"}
        </TooltipContent>
      </Tooltip>
      .
      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${profile.email} to clipboard` : ""}
      </span>
    </p>
  );
}
