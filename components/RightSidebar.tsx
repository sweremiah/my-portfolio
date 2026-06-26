"use client";
import { techStack, profile } from "@/data/portfolio";
import { useModal } from "@/context/ModalContext";
import { toast } from "sonner";
import { Code2, Terminal, Music, Coffee, Cpu, Sparkles, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
interface TechStackCategoryProps {
  category: string;
  items: string[];
  selectedTech: string;
  onTechSelect: (tech: string) => void;
}
const TechStackCategory: React.FC<TechStackCategoryProps> = ({
  category,
  items,
  selectedTech,
  onTechSelect,

}) => {
  return (
    <div className="group flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-3)] mb-0"
           style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {category}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => {
          const isActive = selectedTech === item;
          return (
            <span
              key={item}
              onClick={() => onTechSelect(isActive ? "" : item)}
              className={`tag tag-interactive text-[10px] py-1 px-2.5 rounded-md font-semibold select-none border transition-all duration-150 ${
                isActive 
                  ? "border-[var(--accent)] bg-[var(--accent-light)] text-[var(--accent)] font-bold shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {item}
            </span>
          );
        })}
      </div>
    </div>
  );
};
interface RightSidebarProps {
  selectedTech: string;
  onTechSelect: (tech: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}
export default function RightSidebar({ selectedTech, onTechSelect, theme, toggleTheme }: RightSidebarProps) {
  const { openContactModal } = useModal();
  return (

    <aside className="w-full flex flex-col justify-between select-none">

      {/* <div className="p-1 rounded-2xl bg-[var(--surface-2)]">
        <button
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
        </button>
      </div> */}

      <div className="flex flex-col gap-5">
        {/* Tech Stack Heading */}
        <div className="flex flex-col gap-3">
          <p className="section-label mb-1 text-[10px]">
            <Code2 size={13} className="text-[var(--accent)]" />
            Skills & Technologies
          </p>
          
          {selectedTech && (
            <div className="flex items-center justify-between p-2 rounded-lg bg-[var(--accent-light)] border border-[var(--accent-mid)] text-[var(--accent)] text-[10px] font-bold"
                 style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <span>Filtered by: {selectedTech}</span>
              <button 
                onClick={() => onTechSelect("")}
                className="hover:underline cursor-pointer border-none bg-transparent text-[var(--accent)] font-bold"
              >
                Clear [x]
              </button>
            </div>
          )}
          <div className="flex flex-col gap-4">
            {Object.entries(techStack).map(([category, items]) => (
              <TechStackCategory
                key={category}
                category={category}
                items={items}
                selectedTech={selectedTech}
                onTechSelect={onTechSelect}
              />
            ))}
          </div>
        </div>
        <div className="divider my-2" />
      </div>
      <div className="flex flex-col gap-4 mt-4">
        {/* Open to Collaboration Widget */}
        <div className="p-4 rounded-xl border border-[var(--accent-mid)] bg-[var(--accent-light)] flex flex-col gap-1.5 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-20 h-20 bg-[var(--accent)] opacity-5 rounded-full blur-lg" />
          <p className="text-xs font-bold text-[var(--accent)] mb-0.5">
            Open to Collaborations
          </p>
          <p className="text-[10px] leading-relaxed text-[var(--ink-2)] mb-2 font-medium">
            Let's build reliable software or prototype IoT hardware solutions.
          </p>
          <button
            type="button"
            onClick={() => {
              openContactModal();
              toast.info(`Let's connect! Direct email: ${profile.email}`);
            }}
            className="w-full text-center text-[10px] font-bold py-1.5 rounded-lg border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-all cursor-pointer"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Initiate Contact →
          </button>
        </div>
        {/* Footer */}
        <p className="text-[9px] text-center text-[var(--ink-3)] font-semibold tracking-wider uppercase mb-0"
           style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          © 2026 Jeremiah Manalang
        </p>
      </div>
    </aside>
  );
}