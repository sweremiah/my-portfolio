"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";

export type ChannelCell = {
  id: string;
  label: string;
  handle: string;
  icon: ReactNode;
  href?: string;
  copyText?: string;
  shortcut?: string;
};

export default function ContactChannels({
  channels,
  className,
}: {
  channels: ChannelCell[];
  className?: string;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const triggerCopy = useCallback(async (cell: ChannelCell) => {
    if (!cell.copyText) return;
    try {
      await navigator.clipboard.writeText(cell.copyText);
      setCopiedId(cell.id);
      toast.success(`${cell.label} copied to clipboard`, {
        description: cell.copyText,
      });
      setTimeout(() => {
        setCopiedId((prev) => (prev === cell.id ? null : prev));
      }, 2000);
    } catch {
      if (cell.href) window.location.href = cell.href;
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

      const match = channels.find(
        (c) => c.copyText && c.shortcut?.toLowerCase() === event.key.toLowerCase()
      );
      if (match) {
        event.preventDefault();
        void triggerCopy(match);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [channels, triggerCopy]);

  return (
    <div
      className={cn(
        "grid grid-cols-1 overflow-hidden rounded-lg border-l border-t border-dashed border-line-strong bg-surface sm:grid-cols-2",
        className
      )}
    >
      {channels.map((cell) => {
        const isCopy = Boolean(cell.copyText);
        const isCopied = copiedId === cell.id;

        const inner = (
          <div className="group relative flex h-full w-full items-center gap-3 overflow-hidden p-4 text-left transition-colors hover:bg-surface-subtle/60">
            <div
              aria-hidden="true"
              className="blueprint-surface pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-line-strong group-hover:text-ink">
              {cell.icon}
            </span>
            <div className="relative z-10 min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-tight text-ink">
                {cell.label}
              </p>
              <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                {cell.handle}
              </p>
            </div>
            <span className="relative z-10 ml-auto shrink-0 text-muted transition-all duration-200 group-hover:text-ink">
              {isCopy ? (
                isCopied ? (
                  <Check size={14} className="text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )
              ) : (
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              )}
            </span>
          </div>
        );

        if (isCopy) {
          return (
            <Tooltip key={cell.id}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => void triggerCopy(cell)}
                  className="block w-full border-b border-r border-dashed border-line-strong focus-visible:outline-none"
                >
                  {inner}
                </button>
              </TooltipTrigger>
              <TooltipContent className="flex items-center gap-1.5">
                <span>{isCopied ? "Copied!" : `Copy ${cell.label.toLowerCase()}`}</span>
                {cell.shortcut && (
                  <kbd className="rounded bg-surface/20 px-1 py-0.5 font-mono text-[10px] uppercase">
                    {cell.shortcut}
                  </kbd>
                )}
              </TooltipContent>
            </Tooltip>
          );
        }

        return (
          <Tooltip key={cell.id}>
            <TooltipTrigger asChild>
              <a
                href={cell.href ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full border-b border-r border-dashed border-line-strong no-underline focus-visible:outline-none"
              >
                {inner}
              </a>
            </TooltipTrigger>
            <TooltipContent>Open {cell.label}</TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}
