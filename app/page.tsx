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
import AwardsSection from "@/components/AwardsSection";
export type TabType = "projects" | "experience" | "achievements";
export default function Home() {
  const [isNarrow, setIsNarrow] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // App-level state for workbench and filtering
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
              {/* <ProjectsSection />
              <ExperienceSection />
              <AwardsSection /> */}

              {/* All sections displayed together */}
              <div className="flex flex-col gap-6">
                <ProjectsSection
                  selectedTech={selectedTech}
                  setSelectedTech={setSelectedTech}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
                <ExperienceSection />
                <AchievementsSection />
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