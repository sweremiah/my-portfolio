import type { MetadataRoute } from "next";
import { experience, projects } from "@/data/portfolio";
import { blogs } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    "/projects",
    "/experiences",
    "/experience",
    ...blogs.map((blog) => `/blogs/${blog.slug}`),
    ...experience.map((company) => `/companies/${company.id}`),
    ...projects.map((project) => `/work/${project.id === "sales-mobility-approval" ? "sales-mobility" : project.id}`),
  ];
  return paths.map((path) => ({
    url: `https://the-jeremiah-portfolio.vercel.app${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
