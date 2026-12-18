"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";

export default function HeroActions() {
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
    <>
      <motion.a
        href={profile.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open résumé PDF (opens in a new tab)"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.96 }}
        className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-medium text-paper no-underline transition-opacity hover:opacity-90"
      >
        <FileText size={13.5} aria-hidden="true" />
        <span>Résumé</span>
        <ArrowUpRight size={12.5} aria-hidden="true" />
      </motion.a>

      <motion.button
        type="button"
        onClick={copyEmail}
        aria-label={`Copy email address ${profile.email}`}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.96 }}
        className="tactile-surface inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-ink"
      >
        {copied ? (
          <Check size={13.5} className="text-status" aria-hidden="true" />
        ) : (
          <Copy size={13.5} className="text-muted" aria-hidden="true" />
        )}
        <span>{copied ? "Copied" : "Copy email"}</span>
      </motion.button>

      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${profile.email} to clipboard` : ""}
      </span>
    </>
  );
}
