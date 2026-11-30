import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-dashed border-line px-5 py-5 text-[12px] text-muted sm:px-6">
      <span className="font-mono text-[11px]">
        © {new Date().getFullYear()} {profile.name}
      </span>
      <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink"
        >
          Email
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink"
        >
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink"
        >
          GitHub
        </a>
        <a
          href={profile.instagram}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink"
        >
          Instagram
        </a>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[32px] items-center transition-colors hover:text-ink"
        >
          Résumé
        </a>
      </nav>
    </footer>
  );
}
