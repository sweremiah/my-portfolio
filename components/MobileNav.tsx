"use client";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import LeftSidebar from "./LeftSidebar";
import RightSidebar from "./RightSidebar";
import { TabType } from "@/app/page";
import { Menu, X, ShieldAlert, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
interface MobileNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  selectedTech: string;
  setSelectedTech: (tech: string) => void;
  handleTechSelect: (tech: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}
type Panel = "profile" | "stack" | null;
export default function MobileNav({
  activeTab,
  setActiveTab,
  selectedTech,
  setSelectedTech,
  handleTechSelect,
  theme,
  toggleTheme
}: MobileNavProps) {
  const [open, setOpen] = useState<Panel>(null);
  const togglePanel = (panel: Panel) => {
    setOpen(open === panel ? null : panel);
  };
  return (
    <>
      {/* Top Bar Navigation */}
      <div
        className="min-[1600px]:hidden flex items-center justify-between px-4 py-3 flex-shrink-0 relative z-30"
        style={{
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <button
          onClick={() => togglePanel("profile")}
          style={{ color: "var(--ink-2)", background: "transparent", border: "none", cursor: "pointer", padding: "6px" }}
          aria-label="Profile Info"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "var(--accent)" }}
          >
            <span
              style={{ color: "white", fontWeight: 800, fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}
            >
              JM
            </span>
          </div>
          <p
            className="text-display-md text-xs leading-none font-bold"
            style={{ color: "var(--ink)" }}
          >
            {profile.name}
          </p>
        </div>
        <button
          onClick={() => togglePanel("stack")}
          className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
          style={{
            color: "var(--accent)",
            background: "var(--accent-light)",
            border: "1px solid var(--accent-mid)",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          Stack
        </button>
      </div>
      {/* Backdrop for Overlay drawers */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 bg-black z-40 min-[1600px]:hidden"
          />
        )}
      </AnimatePresence>
      {/* Profile Overlay drawer (Left Slide-in) */}
      <div
        className={`fixed top-0 left-0 h-screen w-[290px] z-50 overflow-y-auto transition-transform duration-300 min-[1600px]:hidden ${
          open === "profile" ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderRight: "1px solid var(--border-2)",
          padding: "48px 20px 20px 20px",
        }}
      >
        <button
          onClick={() => setOpen(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-2)]"
          aria-label="Close Profile Drawer"
        >
          <X size={15} />
        </button>
        <LeftSidebar theme={theme} toggleTheme={toggleTheme} />
      </div>
      {/* Tech Stack Overlay drawer (Right Slide-in) */}
      <div
        className={`fixed top-0 right-0 h-screen w-[290px] z-50 overflow-y-auto transition-transform duration-300 min-[1600px]:hidden ${
          open === "stack" ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderLeft: "1px solid var(--border-2)",
          padding: "48px 20px 20px 20px",
        }}
      >
        <button
          onClick={() => setOpen(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-2)]"
          aria-label="Close Stack Drawer"
        >
          <X size={15} />
        </button>
        <RightSidebar
          selectedTech={selectedTech}
          onTechSelect={(tech) => {
            handleTechSelect(tech);
            setOpen(null); // Close sidebar on tag click
          }}
        />
      </div>
    </>
  );
}