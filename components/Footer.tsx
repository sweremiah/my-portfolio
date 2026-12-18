"use client";

import { usePathname } from "next/navigation";
import LandingFooter from "@/components/editorial/LandingFooter";
import { profile } from "@/data/portfolio";

export default function Footer() {
  const pathname = usePathname();

  if (pathname === "/") {
    return <LandingFooter />;
  }

  return (
    <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pb-8 pt-10 text-[12px] text-muted sm:px-6">
      <span className="font-mono text-[11px]">
        © {new Date().getFullYear()} {profile.name}
      </span>
      <nav
        aria-label="Elsewhere"
        className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] sm:text-[11px]"
      >
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
        >
          Email
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
        >
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
        >
          GitHub
        </a>
        <a
          href={profile.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink active:text-ink sm:min-h-[32px]"
        >
          Instagram
        </a>
      </nav>
    </footer>
  );
}
