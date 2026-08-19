"use client";

import Image from "next/image";
import { profile } from "@/data/portfolio";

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
  return (
    <section className="relative pt-36 sm:pt-44 pb-20 sm:pb-28">
      <div className="absolute -right-16 top-24 h-64 w-64 rounded-full bg-[#d8ff62]/10 blur-[100px]" />
      <div className="relative grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_270px] xl:grid-cols-[minmax(0,1fr)_310px]">
        <div>
          <div className="flex items-center gap-2.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#d8ff62] animate-pulse shadow-[0_0_14px_#d8ff62]" />
            <span className="font-mono text-[10px] text-[#a9afa2] tracking-[0.14em] uppercase">{profile.status}</span>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a9cd42] mb-5">Hello, I&apos;m</p>
          <h1 className="max-w-3xl text-5xl sm:text-7xl xl:text-8xl font-semibold tracking-[-0.055em] text-[#f4f6ed] leading-[0.94] mb-6">
            Jeremiah <span className="font-serif italic font-semibold text-[#d8ff62]">Manalang.</span>
          </h1>

          <p className="text-xl sm:text-2xl text-[#d4d8cf] font-medium mb-3">{profile.title}</p>
          <p className="text-[15px] text-[#a9afa2] leading-relaxed max-w-xl mb-6">{profile.tagline}</p>
          <p className="text-[15px] text-[#a9afa2] leading-relaxed max-w-2xl mb-10">{profile.about[0]}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">Get in Touch</a>
            <button onClick={handleDownload} className="btn-secondary">Resume</button>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">LinkedIn</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[310px] lg:mx-0">
          <div className="absolute -inset-3 rounded-[2rem] border border-[#d8ff62]/15 bg-[#d8ff62]/5 rotate-3" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-white/15 bg-[#181c18] shadow-[0_24px_55px_rgba(0,0,0,0.28)]">
            <Image
              src="/images/jeremiah-manalang.png"
              alt="Jeremiah Manalang"
              fill
              priority
              sizes="(max-width: 1023px) 310px, 25vw"
              className="object-cover object-top scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b0d0c]/80 to-transparent" />
            <p className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4f6ed]">Manila, Philippines</p>
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-3 border-y border-white/10 mt-14">
        {profile.stats.map((s) => (
          <div key={s.label} className="py-5 sm:py-6 sm:px-6 first:pl-0 border-b last:border-b-0 sm:border-b-0 sm:border-r last:border-r-0 border-white/10">
            <p className="font-mono text-2xl font-medium text-[#d8ff62]">{s.value}</p>
            <p className="text-[12px] text-[#d4d8cf] mt-1">{s.label}</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#6f766c] mt-1">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
