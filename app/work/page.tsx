import type { Metadata } from "next";
import DetailLayout from "@/components/DetailLayout";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: "Work — Jeremiah Manalang",
  description: "Enterprise systems, web applications, automation, and connected hardware projects by Jeremiah Manalang.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Work — Jeremiah Manalang", url: "/work" },
};

export default function WorkPage() {
  return (
    <DetailLayout activePath="/work">
      <div className="page-intro">
        <h1>Work</h1>
        <p>A collection of enterprise systems, personal projects, and experiments connecting software with the real world.</p>
      </div>
      <ProjectsSection full />
    </DetailLayout>
  );
}
