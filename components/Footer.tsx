import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="py-12 sm:py-16 border-t border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] text-[#8f968b]">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="text-[12px] text-[#6f766c] mt-1">{profile.location}</p>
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
