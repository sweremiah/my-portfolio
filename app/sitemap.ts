import type { MetadataRoute } from "next";
import { experience, projects } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    "/experience",
    ...experience.map((company) => `/companies/${company.id}`),
    ...projects.map((project) => `/work/${project.id}`),
  ];
  return paths.map((path) => ({
    url: `https://the-jeremiah-portfolio.vercel.app${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
