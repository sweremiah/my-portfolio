"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";
import { Search, SlidersHorizontal, Lock, Globe, ExternalLink, X } from "lucide-react";
interface ProjectsSectionProps {
  selectedTech: string;
  setSelectedTech: (tech: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}
function parseBold(text: string) {
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-[var(--ink)] font-bold">
        {part}
      </strong>
    ) : (
      part
    )
  );
}
// Helper to determine category based on technology stack
const getProjectCategory = (stack: string[], id: string): string => {
  const stackStr = stack.join(" ").toLowerCase();
  if (stackStr.includes("arduino") || stackStr.includes("pico") || stackStr.includes("raspberry")) {
    return "IoT & Hardware";
  }
  if (stackStr.includes("yolo") || stackStr.includes("colab") || stackStr.includes("n8n") || stackStr.includes("unity") || stackStr.includes("app script")) {
    return "AI & Automations";
  }
  return "Web Systems";
};
export default function ProjectsSection({
  selectedTech,
  setSelectedTech,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}: ProjectsSectionProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const categories = ["All", "Web Systems", "IoT & Hardware", "AI & Automations"];
  // Filter projects based on search query, category, and selected technology
  const filteredProjects = projects.filter((project) => {
    const category = getProjectCategory(project.stack, project.id);
    const matchesCategory = selectedCategory === "All" || category === selectedCategory;
    const matchesTech = 
      !selectedTech || 
      project.stack.some(t => t.toLowerCase() === selectedTech.toLowerCase());
    const matchesSearch = 
      !searchQuery || 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      project.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
      project.stack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (project.summary && project.summary.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesTech && matchesSearch;
  });
  const activeProject = projects.find(p => p.id === selectedProjectId);
  return (
    <div className="flex flex-col gap-6">
      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between w-full">
        {/* Category Pills */}
        <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedTech(""); // Reset sidebar filter on manual category change
                }}
                className={`text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all cursor-pointer border ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--border-2)] hover:bg-[var(--surface-hover)]"
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        {/* Text Search Input */}
        <div className="relative w-full md:w-64">
          <span className="absolute inset-y-0 left-3 flex items-center text-[var(--ink-3)] pointer-events-none">
            <Search size={14} />
          </span>
          <input
            type="text"
            placeholder="Search projects or stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] placeholder-[var(--ink-3)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-all"
          />
        </div>
      </div>
      {/* Active Sidebar Filter Badge */}
      {selectedTech && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg w-max bg-[var(--accent-light)] border border-[var(--accent-mid)] text-[var(--accent)] text-[10px] font-bold"
             style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <span>Filtered by tech: {selectedTech}</span>
          <button 
            onClick={() => setSelectedTech("")} 
            className="hover:text-[var(--accent-hover)] cursor-pointer bg-transparent border-none font-bold"
          >
            [x]
          </button>
        </div>
      )}
      {/* Projects Grid */}
      <AnimatePresence mode="popLayout">
        {filteredProjects.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
          >
            {filteredProjects.map((project) => {
              const category = getProjectCategory(project.stack, project.id);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={project.id}
                  onClick={() => setSelectedProjectId(project.id)}
                  className="card card-hover p-5 cursor-pointer flex flex-col justify-between h-[180px] hover:border-[var(--accent-mid)] relative overflow-hidden"
                >
                  <div className="absolute inset-0 blueprint-grid opacity-[0.02] pointer-events-none" />
                  
                  <div>
                    {/* Header: Category & Lock/Open Source status */}
                    <div className="flex items-center justify-between mb-2.5 z-10 relative">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--accent-light)]"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {category}
                      </span>
                      <span className="text-[10px] text-[var(--ink-3)] flex items-center gap-1.5 font-bold"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {project.isPrivate ? (
                          <>
                            <Lock size={10} className="text-[var(--ink-3)]" /> Enterprise
                          </>
                        ) : (
                          <>
                            <Globe size={10} className="text-[var(--accent)]" /> Open Source
                          </>
                        )}
                      </span>
                    </div>
                    {/* Title & Company */}
                    <h3 className="text-sm font-bold text-[var(--ink)] line-clamp-1 mb-1 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-[11px] font-bold text-[var(--ink-3)] uppercase tracking-wider mb-2"
                       style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {project.company} · {project.period}
                    </p>
                    {/* Summary */}
                    <p className="text-xs text-[var(--ink-2)] line-clamp-2 leading-relaxed font-medium">
                      {project.summary || (project.description && project.description[0])}
                    </p>
                  </div>
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1 mt-3 overflow-hidden h-[24px] z-10 relative">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--ink-2)] border border-[var(--border)]"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--ink-3)] border border-[var(--border)] font-bold"
                            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-12 text-center rounded-2xl border border-dashed border-[var(--border-2)] bg-[var(--surface)] text-[var(--ink-3)] flex flex-col items-center gap-2"
          >
            <SlidersHorizontal size={24} className="text-[var(--ink-3)] animate-pulse" />
            <p className="text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              No projects found
            </p>
            <p className="text-[11px] font-medium max-w-[280px]">
              Try adjusting your active category, search string, or tech stack filters.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProjectId && activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ 
              background: "rgba(9, 9, 11, 0.4)", 
              backdropFilter: "blur(6px)", 
              WebkitBackdropFilter: "blur(6px)" 
            }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-xl rounded-2xl border p-6 relative overflow-hidden flex flex-col max-h-[85vh]"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border-2)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProjectId(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer transition-all z-20"
                aria-label="Close Case Study"
              >
                <X size={15} />
              </button>
              <div className="overflow-y-auto pr-1">
                {/* Meta Head */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--accent-light)]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {getProjectCategory(activeProject.stack, activeProject.id)}
                  </span>
                  {activeProject.isPrivate ? (
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--ink-3)] px-2 py-0.5 rounded bg-[var(--surface-2)] flex items-center gap-1"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      <Lock size={9} /> Enterprise
                    </span>
                  ) : (
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--emerald)] px-2 py-0.5 rounded bg-[var(--emerald-light)] flex items-center gap-1"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      <Globe size={9} /> Open Source
                    </span>
                  )}
                </div>
                {/* Project Title */}
                <h3 className="text-lg font-bold text-[var(--ink)] leading-snug mb-1 pr-10">
                  {activeProject.title}
                </h3>
                <p className="text-xs font-bold text-[var(--ink-3)] uppercase tracking-wider mb-5"
                   style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {activeProject.company} · {activeProject.period}
                </p>
                {/* Details Section */}
                <div className="flex flex-col gap-4">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-3)] mb-2"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      Key Responsibilities &amp; Architecture
                    </h4>
                    <ul className="flex flex-col gap-2.5 pl-0 m-0">
                      {activeProject.description.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs leading-relaxed text-[var(--ink-2)] font-medium">
                          <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                          <span>{parseBold(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="divider my-2" />
                  {/* Complete Tech Stack */}
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-3)] mb-2.5"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      Technologies Employed
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.stack.map((tech) => (
                        <span key={tech} className="tag text-[10px] py-0.5 px-2 font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* Code Link (if open source) */}
                  {!activeProject.isPrivate && activeProject.link && (
                    <div className="mt-4">
                      <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary inline-flex text-xs font-semibold py-2 px-4 gap-2 w-full sm:w-max justify-center"
                      >
                        <ExternalLink size={12} />
                        View Source Code
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}