"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";
import { toast } from "sonner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { experience, profile, selectedProjects } from "@/data/portfolio";

const assistants = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    baseUrl: "https://chatgpt.com/",
    accent: "hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400",
  },
  {
    id: "claude",
    name: "Claude",
    baseUrl: "https://claude.ai/new",
    accent: "hover:border-orange-500/40 hover:text-orange-600 dark:hover:text-orange-400",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    baseUrl: "https://www.perplexity.ai/search",
    accent: "hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-sky-400",
  },
  {
    id: "grok",
    name: "Grok",
    baseUrl: "https://grok.com/",
    accent: "hover:border-zinc-500/50 hover:text-ink",
  },
] as const;

function buildPortfolioPrompt() {
  const roles = experience
    .slice(0, 3)
    .map((e) => `${e.role} at ${e.company} (${e.period})`)
    .join("; ");
  const work = selectedProjects
    .map((p) => `${p.title} (${p.stack.slice(0, 3).join(", ")})`)
    .join("; ");

  return `Give me a concise recruiter-friendly overview of ${profile.name} (${profile.title}, based in ${profile.location}). Key experience: ${roles}. Featured projects: ${work}. Core focus: ${profile.tagline} Highlight strengths across enterprise software, full-stack web apps, automation, and connected hardware.`;
}

export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const prompt = buildPortfolioPrompt();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      toast.success("AI prompt copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Unable to copy prompt");
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="group inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface-subtle/70 pl-2.5 pr-3 text-xs font-medium text-ink transition-all hover:border-line-strong hover:bg-surface-hover"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 items-center justify-center bg-ink text-surface transition-transform duration-300 group-hover:scale-105"
            style={{ animation: "mascot-morph 8s ease-in-out infinite" }}
          >
            <span className="flex gap-[3px]">
              <span
                className="block h-1.5 w-[2px] rounded-full bg-current"
                style={{ animation: "mascot-blink 6s infinite" }}
              />
              <span
                className="block h-1.5 w-[2px] rounded-full bg-current"
                style={{ animation: "mascot-blink 6s infinite" }}
              />
            </span>
          </span>
          <span>Ask AI</span>
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-80 sm:w-[340px]">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-muted" aria-hidden="true" />
          <p className="text-sm font-semibold tracking-tight text-ink">
            Ask an AI about Jeremiah
          </p>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Launch a pre-filled summary of my experience, stack, and shipped
          systems in your preferred assistant.
        </p>

        <div
          className="mt-3.5 grid grid-cols-2 gap-2"
          aria-label="Choose an AI assistant"
        >
          {assistants.map((item) => {
            const url = new URL(item.baseUrl);
            url.searchParams.set("q", prompt);
            return (
              <a
                key={item.id}
                href={url.toString()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={`group flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2.5 font-mono text-xs font-medium text-ink-secondary no-underline transition-all hover:-translate-y-0.5 ${item.accent}`}
              >
                <span>{item.name}</span>
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-line-strong py-2 font-mono text-[11px] text-muted transition-colors hover:bg-surface-hover hover:text-ink"
        >
          {copied ? (
            <Check size={12} className="text-emerald-500" aria-hidden="true" />
          ) : (
            <Copy size={12} aria-hidden="true" />
          )}
          <span>{copied ? "Prompt copied!" : "Copy prompt instead"}</span>
        </button>
      </PopoverContent>
    </Popover>
  );
}
