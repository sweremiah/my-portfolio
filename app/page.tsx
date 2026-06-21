"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ChatButton from "@/components/ChatButton";
import MobileNav from "@/components/MobileNav";
export type TabType = "projects" | "experience" | "achievements";
export default function Home() {
  const [isNarrow, setIsNarrow] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // App-level state for workbench and filtering
  const [activeTab, setActiveTab] = useState<TabType>("projects");
  const [selectedTech, setSelectedTech] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Theme state
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    setIsNarrow(window.innerWidth < 1600);
    setMounted(true);
    const handleResize = () => setIsNarrow(window.innerWidth < 1600);
    window.addEventListener("resize", handleResize);
    // Initialize theme from localStorage
    const savedTheme = localStorage.getItem("portfolio-theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.className = savedTheme;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
      document.documentElement.className = "dark";
    }
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    document.documentElement.className = nextTheme;
  };
  // Cross-component interaction: Click tech tag in RightSidebar to filter projects
  const handleTechSelect = (tech: string) => {
    setSelectedTech(tech);
    setActiveTab("projects");
    setSelectedCategory("All"); // Reset category to avoid conflicts
    setSearchQuery(""); // Reset text search
  };
  if (!mounted) return null;
  return (
    <div
      style={{
        background: "var(--bg)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
      className="blueprint-grid transition-all duration-300"
    >
      {/* Decorative Glowing Blobs (Muted in dark theme, vibrant in light) */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 dark:bg-indigo-600/5 blur-[130px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-500/10 dark:bg-violet-600/5 blur-[130px] pointer-events-none z-0" />
      {/* Floating Chat Button */}
      <ChatButton />
      {/* Mobile Nav - slides down when narrow */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: isNarrow ? "1fr" : "0fr",
          opacity: isNarrow ? 1 : 0,
          transition: "grid-template-rows 500ms cubic-bezier(0.4, 0, 0.2, 1), opacity 400ms ease",
        }}
        className="relative z-20"
      >
        <div style={{ overflow: "hidden" }}>
          <MobileNav
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            selectedTech={selectedTech}
            setSelectedTech={setSelectedTech}
            handleTechSelect={handleTechSelect}
            theme={theme}
            toggleTheme={toggleTheme}
          />
        </div>
      </div>
      {/* Main layout container */}
      <div
        className="relative z-10"
        style={{
          flex: 1,
          display: "flex",
          padding: isNarrow ? "0" : "1.5vw",
          transition: "padding 500ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            width: "100%",
            margin: "0 auto",
            display: "flex",
            borderRadius: isNarrow ? "0px" : "24px",
            overflow: "hidden",
            border: "1px solid var(--border-2)",
            boxShadow: isNarrow 
              ? "none" 
              : theme === "dark" 
                ? "0 30px 70px -15px rgba(0,0,0,0.8)" 
                : "0 20px 50px -12px rgba(15, 23, 42, 0.08)",
            background: "var(--surface)",
            height: isNarrow ? "auto" : "calc(100vh - 3vw)",
            minHeight: isNarrow ? "100vh" : "unset",
            transition: "all 500ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Left Sidebar */}
          <div
            style={{
              flexShrink: 0,
              overflowY: "auto",
              overflowX: "hidden",
              width: isNarrow ? "0%" : "22%",
              minWidth: isNarrow ? "0px" : "220px",
              maxWidth: "320px",
              borderRight: isNarrow ? "none" : "1px solid var(--border)",
              background: "var(--surface)",
              height: "100%",
              padding: isNarrow ? "0" : "clamp(16px, 2.2vw, 32px)",
              opacity: isNarrow ? 0 : 1,
              pointerEvents: isNarrow ? "none" : "auto",
              transition: "all 500ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <LeftSidebar theme={theme} toggleTheme={toggleTheme} />
          </div>
          {/* Center Main Panel (The Workbench) */}
          <main
            style={{
              flex: 1,
              minWidth: 0,
              overflowY: "auto",
              background: "var(--surface-hover)",
              height: "100%",
            }}
            className="flex flex-col"
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                paddingTop: "clamp(24px, 3.5vw, 44px)",
                paddingLeft: "clamp(24px, 3.5vw, 44px)",
                paddingRight: "clamp(24px, 3.5vw, 44px)",
                paddingBottom: "clamp(24px, 3.5vw, 44px)",
                gap: "clamp(28px, 4vw, 48px)",
              }}
            >
              {/* About Header (Static hero widget) */}
              <AboutSection />
              {/* Interactive Tab Switcher */}
              <div className="flex flex-col gap-6">
                <div 
                  className="flex p-1.5 rounded-2xl w-full sm:w-max gap-1 items-center"
                  style={{
                    background: "var(--surface-2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {(["projects", "experience", "achievements"] as TabType[]).map((tab) => {
                    const isActive = activeTab === tab;
                    const labels: Record<TabType, string> = {
                      projects: "📁 Projects",
                      experience: "💼 Experience",
                      achievements: "🏆 Education & Awards",
                    };
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 sm:flex-none text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer transition-all duration-300 relative ${
                          isActive 
                            ? "text-white" 
                            : "text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/50"
                        }`}
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeTabBg"
                            className="absolute inset-0 rounded-xl"
                            style={{
                              background: "var(--accent)",
                              zIndex: 0,
                            }}
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{labels[tab]}</span>
                      </button>
                    );
                  })}
                </div>
                {/* Tab content panels */}
                <div className="w-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      {activeTab === "projects" && (
                        <ProjectsSection
                          selectedTech={selectedTech}
                          setSelectedTech={setSelectedTech}
                          selectedCategory={selectedCategory}
                          setSelectedCategory={setSelectedCategory}
                          searchQuery={searchQuery}
                          setSearchQuery={setSearchQuery}
                        />
                      )}
                      {activeTab === "experience" && <ExperienceSection />}
                      {activeTab === "achievements" && <AchievementsSection />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </main>
          {/* Right Sidebar */}
          <div
            style={{
              flexShrink: 0,
              overflowY: "auto",
              overflowX: "hidden",
              width: isNarrow ? "0%" : "22%",
              minWidth: isNarrow ? "0px" : "220px",
              maxWidth: "320px",
              borderLeft: isNarrow ? "none" : "1px solid var(--border)",
              background: "var(--surface)",
              height: "100%",
              padding: isNarrow ? "0" : "clamp(16px, 2.2vw, 32px)",
              opacity: isNarrow ? 0 : 1,
              pointerEvents: isNarrow ? "none" : "auto",
              transition: "all 500ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <RightSidebar
              selectedTech={selectedTech}
              onTechSelect={handleTechSelect}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}