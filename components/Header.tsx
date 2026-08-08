"use client";

import { useState, useEffect } from "react";
import { profile } from "@/data/portfolio";
import { useModal } from "@/context/ModalContext";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#stack", label: "Stack" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openContactModal } = useModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#080c10]/80 backdrop-blur-md border-b border-neutral-900" : "bg-transparent"
      }`}
    >
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#" className="font-mono text-sm text-neutral-300 hover:text-white transition-colors no-underline">
          {profile.name.split(" ")[0].toLowerCase()}.
          <span className="text-neutral-500">{profile.name.split(" ")[1]?.toLowerCase()}</span>
        </a>

        <nav className="hidden sm:flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} className="link-hover text-[13px] font-medium">
              {label}
            </a>
          ))}
          <button onClick={() => openContactModal()} className="btn-primary text-[12px] py-1.5 px-3">
            Contact
          </button>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden text-neutral-400 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-1"
          aria-label="Menu"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav className="sm:hidden border-t border-neutral-900 bg-[#080c10]/95 backdrop-blur-md px-6 py-4 flex flex-col gap-3">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="link-hover text-[14px] font-medium py-1"
            >
              {label}
            </a>
          ))}
          <button
            onClick={() => { openContactModal(); setMenuOpen(false); }}
            className="btn-primary text-[13px] w-fit mt-1"
          >
            Contact
          </button>
        </nav>
      )}
    </header>
  );
}
