import Link from "next/link";
import Image from "next/image";
import CommandMenu from "@/components/CommandMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/portfolio";

type SiteHeaderProps = {
  activeSection?: "home" | "resume";
};

export default function SiteHeader(_props: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label={profile.name}
          className="group flex items-center text-sm font-medium tracking-tight text-ink no-underline"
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
        </Link>

        <div className="flex items-center gap-1.5">
          <CommandMenu />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
