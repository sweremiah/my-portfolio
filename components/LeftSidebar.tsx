"use client";
import { profile } from "@/data/portfolio";
import Image from "next/image";
import { useModal } from "@/context/ModalContext";
import { Phone, Mail, Briefcase, Download, MapPin, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
const IconLinkedIn = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const IconGitHub = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);
const IconInstagram = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
interface LeftSidebarProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}
export default function LeftSidebar({ theme, toggleTheme }: LeftSidebarProps) {
  const { openContactModal } = useModal();
  const [downloading, setDownloading] = useState(false);
  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await fetch("/data/pdf/jeremiah_manalang_cv_v2.pdf");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "jeremiah_manalang_cv_v2.pdf";
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setDownloading(false), 800);
    }
  };
  return (
    <aside className="w-full flex flex-col justify-between select-none">
      <div className="flex flex-col gap-5">
        {/* Avatar Area */}
        <div className="relative group">
          <motion.div
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="relative w-full aspect-square rounded-[2rem] overflow-hidden bg-[var(--surface-2)]"
            style={{
              border: "1.5px solid var(--border-2)",
            }}
          >
            <Image
              src="/images/jeremiah-manalang.png"
              alt="Jeremiah Manalang"
              width={400}
              height={400}
              quality={100}
              priority={true}
              className="object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500 ease-out"
            />
          </motion.div>
          {/* Status Badge */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md bg-[var(--surface)] border border-[var(--border-2)] text-[var(--ink-2)]"
               style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <span className="w-2 h-2 rounded-full bg-[var(--emerald)] pulse-glow" />
            Active Online
          </div>
        </div>
        {/* Identity */}
        <div className="text-center sm:text-left mt-4">
          <h1 className="text-display-lg text-[var(--ink)] leading-[1.1] mb-1.5 font-bold">
            {profile.name}
          </h1>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-3"
             style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {profile.title}
          </p>
          <div className="flex items-center justify-center sm:justify-start gap-1.5 text-caption font-semibold text-[var(--ink-3)]">
            <MapPin size={12} className="text-[var(--accent)]" />
            {profile.location}
          </div>
        </div>
        <div className="divider my-2" />
        {/* Action Controls */}
        <div className="flex flex-col gap-2.5">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={openContactModal}
            className="btn-primary w-full text-xs font-semibold py-3 flex items-center justify-center gap-2"
          >
            <Mail size={14} />
            Let's Talk
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleDownload}
            disabled={downloading}
            className="btn-secondary w-full text-xs font-semibold py-3 flex items-center justify-center gap-2"
          >
            <Download size={14} className={downloading ? "animate-bounce" : ""} />
            {downloading ? "Downloading..." : "Get Resume"}
          </motion.button>
        </div>
        <div className="divider my-2" />
        {/* Contact Info Widget */}
        {/* <div className="flex flex-col gap-3">
          <p className="section-label mb-1 text-[10px]">Contact Details</p>
          {/* <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-3 text-xs font-semibold text-[var(--ink-2)] hover:text-[var(--accent)] no-underline group"
          >
            <span className="p-1.5 rounded-lg bg-[var(--surface-2)] text-[var(--ink-3)] group-hover:bg-[var(--accent-light)] group-hover:text-[var(--accent)] transition-colors">
              <Phone size={13} />
            </span>
            <span>{profile.phone}</span>
          </a> */}
          {/* <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 text-xs font-semibold text-[var(--ink-2)] hover:text-[var(--accent)] no-underline group min-w-0"
          >
            <span className="p-1.5 rounded-lg bg-[var(--surface-2)] text-[var(--ink-3)] group-hover:bg-[var(--accent-light)] group-hover:text-[var(--accent)] transition-colors">
              <Mail size={13} />
            </span>
            <span className="truncate flex-1">{profile.email}</span>
          </a>
          <div className="flex items-center gap-3 text-xs font-semibold text-[var(--ink-2)]">
            <span className="p-1.5 rounded-lg bg-[var(--surface-2)] text-[var(--ink-3)]">
              <Briefcase size={13} />
            </span>
            <span className="truncate">{profile.company}</span>
          </div>
        </div> */}
      </div>
      {/* Footer Area - Theme Toggle & Social Links */}
      <div className="flex flex-col gap-4 mt-4">
        {/* Theme Switcher Widget */}
        {/* <div className="flex items-center justify-between p-2 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
          <span className="text-[10px] font-bold text-[var(--ink-3)] uppercase px-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Visual Mode
          </span>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--surface)] text-[var(--ink-2)] border border-[var(--border)] cursor-pointer hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {theme === "light" ? (
              <>
                <Moon size={12} />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun size={12} />
                <span>Light</span>
              </>
            )}
          </button>
        </div> */}
        {/* Social Links */}
        <div className="flex flex-col gap-2">
          <p className="section-label mb-1 text-[10px]">Connect</p>
          <div className="flex gap-2">
            {[
              { href: profile.linkedin, icon: <IconLinkedIn />, label: "LinkedIn" },
              { href: profile.github, icon: <IconGitHub />, label: "GitHub" },
              { href: profile.instagram, icon: <IconInstagram />, label: "Instagram" },
            ].map(({ href, icon, label }) => (
              <motion.a
                key={label}
                href={href}
                title={label}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-xl flex items-center justify-center no-underline border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-3)] hover:border-[var(--accent)] hover:bg-[var(--accent-light)] hover:text-[var(--accent)] transition-all"
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}