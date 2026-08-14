import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-neutral-900">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] text-neutral-600">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="text-[12px] text-neutral-600 mt-1">{profile.location}</p>
        </div>
        <div className="flex items-center gap-5">
          <a href={`mailto:${profile.email}`} className="link-hover text-[13px] font-mono">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="link-hover text-[13px]">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-hover text-[13px]">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
