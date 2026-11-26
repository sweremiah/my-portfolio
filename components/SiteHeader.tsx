"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CommandMenu from "@/components/CommandMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/portfolio";

type SiteHeaderProps = {
  activeSection?: "home" | "resume";
};

const navItems = [
  { label: "Home", href: "/", key: "home" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "Experience", href: "/experiences", key: "experiences" },
  { label: "Background", href: "/?tab=resume", key: "resume" },
] as const;

export default function SiteHeader({ activeSection }: SiteHeaderProps) {
  const pathname = usePathname();

  function isActive(key: (typeof navItems)[number]["key"]) {
    if (pathname === "/") {
      const current = activeSection ?? "home";
      return current === key;
    }
    if (key === "projects") {
      return pathname.startsWith("/projects") || pathname.startsWith("/work");
    }
    if (key === "experiences") {
      return (
        pathname.startsWith("/experiences") ||
        pathname.startsWith("/experience") ||
        pathname.startsWith("/companies")
      );
    }
    return false;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 text-sm font-medium tracking-tight text-ink no-underline"
        >
          <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-line bg-surface-subtle ring-2 ring-transparent transition-all group-hover:ring-line-strong">
            <Image
              src="/images/jeremiah-manalang.png"
              alt={profile.name}
              fill
              sizes="28px"
              className="object-cover object-top"
            />
          </span>
          <span className="hidden truncate font-semibold tracking-[-0.02em] transition-opacity group-hover:opacity-80 min-[420px]:inline">
            {profile.name}
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-0.5"
          >
            {navItems.map((item) => {
              const active = isActive(item.key);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:text-[13px] ${
                    active
                      ? "bg-surface-subtle text-ink"
                      : "text-muted hover:bg-surface-hover hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-1 flex items-center gap-1.5 border-l border-line pl-2">
            <CommandMenu />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
