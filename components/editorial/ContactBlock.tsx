"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Code2,
  Copy,
  Mail,
} from "lucide-react";
import { toast } from "sonner";
import { formatSocialHandle, profile } from "@/data/portfolio";

export default function ContactBlock() {
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: profile.email,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }
      if (event.key.toLowerCase() === "e") {
        event.preventDefault();
        void copyEmail();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [copyEmail]);

  const channels = [
    {
      id: "github",
      label: "GitHub",
      handle: formatSocialHandle(profile.github, "github"),
      href: profile.github,
      icon: <Code2 size={15} aria-hidden="true" />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: formatSocialHandle(profile.linkedin, "linkedin"),
      href: profile.linkedin,
      icon: <Briefcase size={15} aria-hidden="true" />,
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: formatSocialHandle(profile.instagram, "instagram"),
      href: profile.instagram,
      icon: <Camera size={15} aria-hidden="true" />,
    },
  ];

  return (
    <div>
      {/* Editorial Callout (yhel.online) */}
      <div className="px-5 py-6 sm:px-6 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
          <span>{profile.location} · GMT+8</span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            Press
            <kbd className="rounded border border-line bg-soft px-1.5 py-0.5 text-[10px] text-ink">
              E
            </kbd>
            to copy email
          </span>
        </div>

        <h3 className="mt-4 font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.015em] text-ink sm:text-[40px]">
          Let’s build something <span className="italic">useful.</span>
        </h3>

        <p className="mt-2.5 max-w-[54ch] text-[14px] leading-[1.7] text-muted">
          Open to opportunities, collaborations, or conversations about
          enterprise software, automation, and connected hardware.
        </p>
      </div>

      {/* 2x2 Flush Crosshatch Blueprint Social/Contact Grid (akoder.xyz) */}
      <div className="grid grid-cols-1 border-t border-dashed border-line sm:grid-cols-2">
        {/* Cell 1: One-click Copy Email */}
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="group relative flex w-full items-center gap-3 overflow-hidden border-b border-dashed border-line p-4 text-left transition-colors hover:bg-soft/35 sm:border-r"
        >
          <span
            aria-hidden="true"
            className="blueprint-cell pointer-events-none absolute inset-0 opacity-60 transition-opacity group-hover:opacity-100"
          />
          <span className="tactile-surface relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-ink">
            <Mail size={15} aria-hidden="true" />
          </span>
          <span className="relative z-10 min-w-0 flex-1">
            <span className="block text-[13.5px] font-medium leading-none text-ink">
              Email
            </span>
            <span className="mt-1.5 block truncate font-mono text-[11.5px] text-muted">
              {profile.email}
            </span>
          </span>
          <span className="relative z-10 ml-auto shrink-0 text-muted transition-colors group-hover:text-accent">
            {copied ? (
              <Check size={14} className="text-status" aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
          </span>
        </button>

        {/* Cells 2–4: External Channels */}
        {channels.map((channel, idx) => {
          const isLeftCol = idx % 2 === 1;
          const isTopRow = idx === 0;
          return (
            <a
              key={channel.id}
              href={channel.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative flex items-center gap-3 overflow-hidden p-4 no-underline transition-colors hover:bg-soft/35 ${
                isTopRow
                  ? "border-b border-dashed border-line"
                  : idx === 1
                    ? "border-b border-dashed border-line sm:border-b-0 sm:border-r"
                    : ""
              } ${isLeftCol ? "sm:border-r sm:border-dashed sm:border-line" : ""}`}
            >
              <span
                aria-hidden="true"
                className="blueprint-cell pointer-events-none absolute inset-0 opacity-60 transition-opacity group-hover:opacity-100"
              />
              <span className="tactile-surface relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-ink">
                {channel.icon}
              </span>
              <span className="relative z-10 min-w-0 flex-1">
                <span className="block text-[13.5px] font-medium leading-none text-ink">
                  {channel.label}
                </span>
                <span className="mt-1.5 block truncate font-mono text-[11.5px] text-muted">
                  {channel.handle}
                </span>
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="relative z-10 ml-auto shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
