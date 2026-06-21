"use client";
import { useState } from "react";
import { techStack, profile } from "@/data/portfolio";
import { useModal } from "@/context/ModalContext";
import { toast } from "sonner";
import { Code2, Terminal, Music, Coffee, Cpu, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
interface TechStackCategoryProps {
  category: string;
  items: string[];
  selectedTech: string;
  onTechSelect: (tech: string) => void;
  isExpanded: boolean;
  onToggle: () => void;
  initialCount?: number;
}
const TechStackCategory: React.FC<TechStackCategoryProps> = ({
  category,
  items,
  selectedTech,
  onTechSelect,
  isExpanded,
  onToggle,
  initialCount = 5
}) => {
  const hasMore = items.length > initialCount;
  const displayedItems = isExpanded ? items : items.slice(0, initialCount);
  const hiddenCount = items.length - initialCount;
  return (
    <div className="group flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-3)] mb-0"
           style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {category}
        </p>
        {hasMore && (
          <button
            onClick={onToggle}
            className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all cursor-pointer"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {isExpanded ? 'Less' : `+${hiddenCount}`}
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {displayedItems.map((item) => {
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
}
export default function RightSidebar({ selectedTech, onTechSelect }: RightSidebarProps) {
  const { openContactModal } = useModal();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const handleCategoryToggle = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };
  return (
    <aside className="w-full h-full flex flex-col justify-between select-none">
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
                isExpanded={expandedCategory === category}
                onToggle={() => handleCategoryToggle(category)}
              />
            ))}
          </div>
        </div>
        <div className="divider my-2" />
        {/* Playful Console/System Status widget */}
        <div className="rounded-xl p-3 border border-[var(--border)] bg-[#121214] text-[#a1a1aa] shadow-inner relative overflow-hidden"
             style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <div className="absolute top-1 right-2 flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--red)] opacity-60" />
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] opacity-60" />
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)] opacity-60" />
          </div>
          <p className="text-[9px] font-bold text-[var(--ink-3)] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Terminal size={11} className="text-[var(--accent)]" />
            System Console
          </p>
          <div className="flex flex-col gap-1.5 text-[10px]">
            <div className="flex items-center gap-2">
              <Cpu size={10} className="text-[var(--emerald)]" />
              <span>status: </span>
              <span className="text-[var(--emerald)] font-bold animate-pulse">online</span>
            </div>
            <div className="flex items-center gap-2">
              <Music size={10} className="text-[var(--accent)]" />
              <span className="truncate max-w-[150px]">jam: lofi coder v1.2</span>
            </div>
            <div className="flex items-center gap-2">
              <Coffee size={10} className="text-amber-500" />
              <span>fuel: 85% espresso</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles size={10} className="text-[var(--gold)]" />
              <span>mood: compiling...</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-8">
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