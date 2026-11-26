import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span aria-hidden="true" className="text-line-strong">·</span>
          <span>{profile.location}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            Instagram
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
