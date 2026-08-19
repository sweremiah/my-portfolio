"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import AwardsSection from "@/components/AwardsSection";
import TechStackSection from "@/components/TechStackSection";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Header />

      <main className="page-shell max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <AwardsSection />
        <TechStackSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
