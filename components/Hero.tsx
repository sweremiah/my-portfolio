"use client";

import { profile } from "@/data/portfolio";
import { useModal } from "@/context/ModalContext";

const handleDownload = async () => {
  const res = await fetch("/data/pdf/jeremiah_manalang_cv_v2.pdf");
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "jeremiah_manalang_cv_v2.pdf";
  a.click();
  URL.revokeObjectURL(url);
};

export default function Hero() {
  const { openContactModal } = useModal();

  return (
    <section className="pt-32 pb-8">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-mono text-[11px] text-neutral-500 tracking-wide">
          {profile.status}
        </span>
      </div>

      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-50 leading-[1.1] mb-4">
        {profile.name}
      </h1>

      <p className="text-lg text-neutral-400 font-medium mb-2">{profile.title}</p>

      <p className="text-[15px] text-neutral-500 leading-relaxed max-w-lg mb-8">
        {profile.tagline}
      </p>

      <p className="text-[14px] text-neutral-400 leading-relaxed max-w-xl mb-10">
        {profile.about[0]}
      </p>

      <div className="flex flex-wrap items-center gap-3 mb-12">
        <button onClick={() => openContactModal()} className="btn-primary">
          Get in Touch
        </button>
        <button onClick={handleDownload} className="btn-secondary">
          Resume
        </button>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
          LinkedIn
        </a>
      </div>

      {/* <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-900">
        {profile.stats.map((s) => (
          <div key={s.label}>
            <p className="font-mono text-2xl font-medium text-neutral-100">{s.value}</p>
            <p className="text-[13px] text-neutral-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div> */}
    </section>
  );
}
