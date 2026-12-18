"use client";

import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { toast } from "sonner";
import { useSound } from "@/components/SoundProvider";
import { profile } from "@/data/portfolio";

export default function HeroSocialButtons() {
  const [copied, setCopied] = useState(false);
  const { play } = useSound();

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
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopyEmail}
        aria-label={`Copy email address ${profile.email}`}
        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-ink px-3.5 text-[13px] font-medium text-paper transition-opacity hover:opacity-90 active:scale-[0.98]"
      >
        {copied ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Mail size={14} aria-hidden="true" />
        )}
        <span>{copied ? "Copied" : "Email"}</span>
      </button>

      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub (opens in a new tab)"
        onClick={() => play("click")}
        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-soft px-3.5 text-[13px] font-medium text-ink no-underline transition-colors hover:bg-soft/80 active:scale-[0.98]"
      >
        <SiGithub size={14} aria-hidden="true" />
        <span>GitHub</span>
      </a>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn (opens in a new tab)"
        onClick={() => play("click")}
        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-soft px-3.5 text-[13px] font-medium text-ink no-underline transition-colors hover:bg-soft/80 active:scale-[0.98]"
      >
        <FaLinkedinIn size={13.5} aria-hidden="true" />
        <span>LinkedIn</span>
      </a>

      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${profile.email} to clipboard` : ""}
      </span>
    </div>
  );
}
