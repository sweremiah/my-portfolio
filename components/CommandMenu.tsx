"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Briefcase,
  Copy,
  FolderGit2,
  GraduationCap,
  Home,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { AnimatedSearchIcon } from "@/components/editorial/AnimatedIcons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { experience, profile, projects } from "@/data/portfolio";

export default function CommandMenu({
  variant = "compact",
}: {
  variant?: "compact" | "sidebar" | "icon" | "bar";
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState("⌘K");
  const router = useRouter();

  useEffect(() => {
    const isApple =
      typeof navigator !== "undefined" &&
      /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    setShortcutLabel(isApple ? "⌘K" : "Ctrl K");
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function navigate(href: string) {
    setOpen(false);
    router.push(href);
  }

  function openExternal(url: string) {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function copyEmail() {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email copied to clipboard", { description: profile.email });
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function toggleTheme() {
    setOpen(false);
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // ignore
    }
    toast.success(nextDark ? "Switched to dark mode" : "Switched to light mode");
  }

  return (
    <>
      {variant === "bar" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          aria-label={`Open command menu (${shortcutLabel})`}
          title={`Search (${shortcutLabel})`}
          className="inline-flex h-10 min-w-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 text-muted transition-colors hover:bg-soft hover:text-ink active:bg-soft sm:h-[34px] sm:min-w-0"
        >
          <AnimatedSearchIcon active={hovered} size={14} />
          <kbd className="hidden font-mono text-[10.5px] leading-none text-muted sm:inline">
            {shortcutLabel}
          </kbd>
        </button>
      ) : variant === "icon" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open command menu (⌘K)"
          title="Search (⌘K)"
          className="tactile-surface grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-muted transition-colors hover:text-ink"
        >
          <Search size={15} aria-hidden="true" />
        </button>
      ) : variant === "sidebar" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open command menu"
          className="tactile-surface group mx-3 mb-2 mt-1 flex min-h-[40px] items-center gap-2.5 rounded-[10px] px-3.5 text-[13px] font-medium text-ink"
        >
          <Search
            size={14}
            className="shrink-0 text-muted transition-colors group-hover:text-accent"
            aria-hidden="true"
          />
          <span>Quick jump</span>
          <kbd className="ml-auto rounded border border-line bg-paper/70 px-1.5 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:text-ink">
            ⌘K
          </kbd>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open command menu"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface-subtle/60 px-2 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:bg-surface-hover hover:text-ink"
        >
          <Search size={13} aria-hidden="true" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden rounded border border-line bg-surface px-1 py-0.5 text-[10px] leading-none text-muted sm:inline">
            ⌘K
          </kbd>
        </button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent hideClose className="p-0">
          <DialogTitle className="sr-only">Command palette</DialogTitle>
          <DialogDescription className="sr-only">
            Search and navigate pages, projects, experience, and quick actions.
          </DialogDescription>
          <Command className="flex max-h-[70vh] flex-col bg-surface text-ink">
            <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
              <Search size={15} className="shrink-0 text-muted" aria-hidden="true" />
              <Command.Input
                placeholder="Jump to a page, project, or action…"
                className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command menu"
                className="hidden cursor-pointer rounded border border-line bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted transition-colors hover:border-line-strong hover:text-ink sm:inline"
              >
                ESC
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command menu"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-soft hover:text-ink active:bg-soft sm:hidden"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <Command.List className="overflow-y-auto p-2">
              <Command.Empty className="py-8 text-center font-mono text-xs text-muted">
                No matching commands or projects.
              </Command.Empty>

              <Command.Group
                heading="Navigation"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
              >
                <Command.Item
                  onSelect={() => navigate("/")}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <Home size={14} className="text-muted" aria-hidden="true" />
                  <span>Home</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigate("/projects")}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <FolderGit2 size={14} className="text-muted" aria-hidden="true" />
                  <span>All Projects ({projects.length})</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigate("/experiences")}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <Briefcase size={14} className="text-muted" aria-hidden="true" />
                  <span>Experience</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigate("/college")}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <GraduationCap size={14} className="text-muted" aria-hidden="true" />
                  <span>College &amp; Happenings</span>
                </Command.Item>
              </Command.Group>

              <Command.Group
                heading="Projects"
                className="mt-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
              >
                {projects.map((project) => (
                  <Command.Item
                    key={project.id}
                    value={`${project.title} ${project.company} ${project.category} ${project.stack.join(" ")}`}
                    onSelect={() => navigate(`/projects#${project.id}`)}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                  >
                    <span className="truncate font-medium">{project.title}</span>
                    <span className="shrink-0 font-mono text-[10px] text-muted">
                      {project.category}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading="Experience"
                className="mt-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
              >
                {experience.map((job) => (
                  <Command.Item
                    key={job.id}
                    value={`${job.company} ${job.role} ${job.stack.join(" ")}`}
                    onSelect={() => navigate(`/experiences#${job.id}`)}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                  >
                    <span className="truncate">{job.company}</span>
                    <span className="shrink-0 font-mono text-[10px] text-muted">
                      {job.role}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading="Quick Actions"
                className="mt-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted"
              >
                <Command.Item
                  onSelect={copyEmail}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <Copy size={14} className="text-muted" aria-hidden="true" />
                  <span>Copy email ({profile.email})</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => openExternal(profile.github)}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <ArrowUpRight size={14} className="text-muted" aria-hidden="true" />
                  <span>Open GitHub</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => openExternal(profile.linkedin)}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <ArrowUpRight size={14} className="text-muted" aria-hidden="true" />
                  <span>Open LinkedIn</span>
                </Command.Item>
                <Command.Item
                  onSelect={toggleTheme}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-xs text-ink-secondary aria-selected:bg-surface-hover aria-selected:text-ink"
                >
                  <Sun size={14} className="hidden text-muted dark:inline" aria-hidden="true" />
                  <Moon size={14} className="inline text-muted dark:hidden" aria-hidden="true" />
                  <span>Toggle Light / Dark theme</span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
