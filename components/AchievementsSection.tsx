"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { education, awards } from "@/data/portfolio";
import { BookOpen, Trophy, Calendar, MapPin, X, Medal, ShieldAlert } from "lucide-react";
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
export default function AchievementsSection() {
  const [selectedAwardId, setSelectedAwardId] = useState<string | null>(null);
  const selectedAward = awards.find((a) => a.id === selectedAwardId);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full relative">
      <div className="absolute inset-0 blueprint-grid opacity-[0.02] pointer-events-none" />
      {/* Left Column: Education */}
      <div className="flex flex-col gap-5">
        <p className="section-label mb-1 text-[10px]">
          <BookOpen size={13} className="text-[var(--accent)]" />
          Academic Journey
        </p>
        <div className="flex flex-col gap-6 relative pl-6 border-l border-[var(--border-2)]">
          {education.map((edu, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              key={edu.id}
              className="relative flex flex-col gap-2"
            >
              {/* Dot indicator */}
              <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-[var(--accent)] border-2 border-[var(--surface)]" />
              <div>
                <h3 className="text-sm font-bold text-[var(--ink)]">
                  {edu.degree}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                  <span className="text-xs font-bold text-[var(--accent)]">
                    {edu.school}
                  </span>
                  <span className="text-[10px] text-[var(--ink-3)] font-bold">
                    · {edu.location}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--gold)] px-2 py-0.5 rounded bg-[var(--gold-light)] border border-amber-200"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {edu.honor}
                  </span>
                  <span className="text-[9px] font-bold text-[var(--ink-3)] flex items-center gap-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    <Calendar size={10} />
                    {edu.period}
                  </span>
                </div>
              </div>
              {/* Bullets */}
              <ul className="flex flex-col gap-2 pl-0 mt-2.5">
                {edu.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[11px] leading-relaxed text-[var(--ink-2)] font-medium">
                    <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-[var(--ink-3)]" />
                    <span>{parseBold(bullet)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Right Column: Awards & Competitions */}
      <div className="flex flex-col gap-5">
        <p className="section-label mb-1 text-[10px]">
          <Trophy size={13} className="text-[var(--gold)]" />
          Awards &amp; Competitions
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {awards.map((award, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              key={award.id}
              onClick={() => setSelectedAwardId(award.id)}
              className="card card-hover p-4 cursor-pointer flex flex-col justify-between h-[120px] hover:border-[var(--accent-mid)] relative overflow-hidden"
            >
              <div className="absolute inset-0 blueprint-grid opacity-[0.02] pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-bold text-[var(--ink-3)] flex items-center gap-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    <Calendar size={10} />
                    {award.period.split(" – ").pop()}
                  </span>
                  <Medal size={13} className="text-[var(--gold)]" />
                </div>
                <h4 className="text-xs font-bold text-[var(--ink)] leading-snug line-clamp-2">
                  {award.title}
                </h4>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-[var(--border)]">
                <span className="text-[9px] font-bold text-[var(--accent)] uppercase tracking-wider truncate max-w-[100px]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {award.company}
                </span>
                <span className="text-[9px] font-bold text-[var(--accent)] hover:underline flex items-center gap-0.5">
                  Details →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Award Modal Lightbox */}
      <AnimatePresence>
        {selectedAwardId && selectedAward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAwardId(null)}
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
              className="w-full max-w-xl rounded-2xl border p-5 relative overflow-hidden flex flex-col max-h-[85vh]"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border-2)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedAwardId(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer transition-all z-20"
                aria-label="Close Award Details"
              >
                <X size={15} />
              </button>
              <div className="overflow-y-auto pr-1">
                {/* Meta details */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--gold)] px-2 py-0.5 rounded bg-[var(--gold-light)] border border-amber-200"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Trophy / Award
                  </span>
                  <span className="text-[9px] font-bold text-[var(--ink-3)] flex items-center gap-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    <Calendar size={10} />
                    {selectedAward.period}
                  </span>
                </div>
                <h3 className="text-md font-bold text-[var(--ink)] leading-snug mb-1 pr-10">
                  {selectedAward.title}
                </h3>
                <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-4"
                   style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {selectedAward.fullcompany}
                </p>
                {/* Bullet details */}
                <div className="text-xs leading-relaxed text-[var(--ink-2)] font-medium mb-5">
                  {selectedAward.description.map((desc, i) => (
                    <p key={i} className="mb-2">
                      {parseBold(desc)}
                    </p>
                  ))}
                </div>
                {/* Certificate/Award Image */}
                {selectedAward.image && (
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[var(--border-2)] mt-2">
                    <img
                      src={selectedAward.image}
                      alt={selectedAward.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}