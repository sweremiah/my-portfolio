"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiGmail, SiInstagram } from "react-icons/si";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";

export default function SocialsGrid() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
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
    <div className="grid grid-cols-1 sm:grid-cols-2">
      {/* Row 1, Col 1: GitHub */}
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="blueprint-cell group flex items-center gap-3.5 border-b border-line px-5 py-4 text-inherit no-underline transition-colors hover:bg-soft/30 sm:border-r sm:px-6"
      >
        <span
          aria-hidden="true"
          className="tactile-surface grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-ink"
        >
          <SiGithub size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-medium leading-[1.35] text-ink">
            GitHub
          </span>
          <span className="mt-0.5 block truncate font-mono text-[12px] text-muted">
            @theJeremiahManalang
          </span>
        </span>
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-muted opacity-0 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
        />
      </a>

      {/* Row 1, Col 2: LinkedIn */}
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        className="blueprint-cell group flex items-center gap-3.5 border-b border-line px-5 py-4 text-inherit no-underline transition-colors hover:bg-soft/30 sm:px-6"
      >
        <span
          aria-hidden="true"
          className="tactile-surface grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[#0A66C2]"
        >
          <FaLinkedinIn size={17} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-medium leading-[1.35] text-ink">
            LinkedIn
          </span>
          <span className="mt-0.5 block truncate font-mono text-[12px] text-muted">
            in/jeremiah-manalang
          </span>
        </span>
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-muted opacity-0 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
        />
      </a>

      {/* Row 2, Col 1: Email (one-click copy) */}
      <button
        type="button"
        onClick={copyEmail}
        aria-label={`Copy email address ${profile.email}`}
        className="blueprint-cell group flex w-full items-center gap-3.5 border-b border-line px-5 py-4 text-left text-inherit transition-colors hover:bg-soft/30 sm:border-b-0 sm:border-r sm:px-6"
      >
        <span
          aria-hidden="true"
          className="tactile-surface grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-ink"
        >
          <SiGmail size={16} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-medium leading-[1.35] text-ink">
            Email
          </span>
          <span className="mt-0.5 block truncate font-mono text-[12px] text-muted">
            {profile.email}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-muted transition-colors group-hover:text-ink"
        >
          {copied ? (
            <Check size={14} className="text-status" />
          ) : (
            <Copy size={14} />
          )}
        </span>
      </button>

      {/* Row 2, Col 2: Instagram */}
      <a
        href={profile.instagram}
        target="_blank"
        rel="noreferrer"
        className="blueprint-cell group flex items-center gap-3.5 px-5 py-4 text-inherit no-underline transition-colors hover:bg-soft/30 sm:px-6"
      >
        <span
          aria-hidden="true"
          className="tactile-surface grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[#E4405F]"
        >
          <SiInstagram size={17} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-medium leading-[1.35] text-ink">
            Instagram
          </span>
          <span className="mt-0.5 block truncate font-mono text-[12px] text-muted">
            @mayajere_
          </span>
        </span>
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-muted opacity-0 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
        />
      </a>
    </div>
  );
}
