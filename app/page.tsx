"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import AwardsSection from "@/components/AwardsSection";
import TechStackSection from "@/components/TechStackSection";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { useModal } from "@/context/ModalContext";

export default function Home() {
  const { isContactModalOpen, closeContactModal } = useModal();

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-3xl mx-auto px-6">
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <AwardsSection />
        <TechStackSection />
        <Footer />
      </main>

      <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
    </div>
  );
}
