"use client";
import { profile } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Cpu, Award, Users, Terminal } from "lucide-react";
interface StatCardProps {
  value: string;
  label: string;
  sub: string;
  funValue: string;
  funLabel: string;
  funSub: string;
  icon: React.ReactNode;
}
const StatCard: React.FC<StatCardProps> = ({
  value,
  label,
  sub,
  funValue,
  funLabel,
  funSub,
  icon
}) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] relative overflow-hidden cursor-pointer select-none flex flex-col justify-between h-36 shadow-sm hover:shadow-md hover:border-[var(--accent-mid)] transition-all"
    >
      {/* Decorative Blueprint Accent lines */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />
      
      <div className="flex items-center justify-between z-10">
        <span className="p-2 rounded-xl bg-[var(--accent-light)] text-[var(--accent)]">
          {icon}
        </span>
        <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-3)]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {isHovered ? "fun fact" : "status"}
        </span>
      </div>
      <div className="relative h-16 mt-3 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={isHovered ? "fun" : "normal"}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 flex flex-col justify-end"
          >
            <h3 className="text-2xl font-extrabold text-[var(--accent)] tracking-tight leading-none"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              {isHovered ? funValue : value}
            </h3>
            <p className="text-xs font-bold text-[var(--ink)] mt-1.5 leading-none">
              {isHovered ? funLabel : label}
            </p>
            <p className="text-[10px] text-[var(--ink-3)] font-semibold mt-1 leading-none"
               style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {isHovered ? funSub : sub}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
export default function AboutSection() {
  const statsData = [
    {
      value: profile.stats[0].value,
      label: profile.stats[0].label,
      sub: profile.stats[0].sub,
      funValue: "Laravel + C++",
      funLabel: "Full-Stack & Hardware",
      funSub: "No stack left behind 🛠️",
      icon: <Cpu size={16} />
    },
    {
      value: profile.stats[1].value,
      label: profile.stats[1].label,
      sub: profile.stats[1].sub,
      funValue: "Est. 2022",
      funLabel: "Continuous Growth",
      funSub: "Powered by caffeine ☕",
      icon: <Award size={16} />
    },
    {
      value: profile.stats[2].value,
      label: profile.stats[2].label,
      sub: profile.stats[2].sub,
      funValue: "99.9%",
      funLabel: "Server Uptime",
      funSub: "Optimized executions ⚡",
      icon: <Users size={16} />
    }
  ];
  return (
    <section className="flex flex-col gap-6">
      {/* Intro Typographic Unit */}
      <div className="flex flex-col gap-3">
        <p className="text-[10px] font-bold text-[var(--accent)] uppercase tracking-widest flex items-center gap-1.5"
           style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <Terminal size={12} />
          systems_dev.py --run
        </p>
        <h2 className="text-display-xl text-[var(--ink)] leading-[1.08] tracking-tight font-extrabold max-w-[720px]">
          I design &amp; develop systems that bridge digital code with physical hardware.
        </h2>
        <div className="flex flex-col gap-4 mt-2 max-w-[680px]">
          {profile.about.map((p, idx) => (
            <p key={idx} className="text-body text-[var(--ink-2)] leading-relaxed font-medium">
              {p}
            </p>
          ))}
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
        {statsData.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>
    </section>
  );
}
