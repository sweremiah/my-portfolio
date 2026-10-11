"use client";

import Link from "next/link";
import { landingTabHref, tabLabels, type LandingTab } from "@/lib/landingTabs";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { experience, projects } from "@/data/portfolio";
import { blogs } from "@/data/blogs";

type SidebarLinkProps = {
  href: string;
  title: string;
  active: boolean;
};

function SidebarLink({ href, title, active }: SidebarLinkProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <motion.span
        className="sidebar-link-label"
        initial={false}
        animate={{ backgroundSize: active || hovered || focused ? "100% 1px" : "0% 1px" }}
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeInOut" }}
      >
        {title}
      </motion.span>
    </Link>
  );
}

type DetailSidebarProps = {
  activePath: string;
  returnTab: LandingTab;
};

export default function DetailSidebar({ activePath, returnTab }: DetailSidebarProps) {
  const sidebarRef = useRef<HTMLElement>(null);
  const [proximity, setProximity] = useState(0);

  useEffect(() => {
    const desktopPointer = window.matchMedia("(min-width: 1200px) and (hover: hover) and (pointer: fine)");

    function updateProximity(event: PointerEvent) {
      const sidebar = sidebarRef.current;
      if (!sidebar || !desktopPointer.matches || event.pointerType === "touch") return;

      const bounds = sidebar.getBoundingClientRect();
      const distanceX = Math.max(bounds.left - event.clientX, 0, event.clientX - bounds.right);
      const distanceY = Math.max(bounds.top - event.clientY, 0, event.clientY - bounds.bottom);
      // Brighten progressively over the last 120px, rather than switching on.
      setProximity(Math.max(0, 1 - Math.hypot(distanceX, distanceY) / 120));
    }

    function resetProximity() {
      setProximity(0);
    }

    window.addEventListener("pointermove", updateProximity, { passive: true });
    window.addEventListener("blur", resetProximity);
    document.documentElement.addEventListener("pointerleave", resetProximity);
    return () => {
      window.removeEventListener("pointermove", updateProximity);
      window.removeEventListener("blur", resetProximity);
      document.documentElement.removeEventListener("pointerleave", resetProximity);
    };
  }, []);

  const sections = [
    {
      title: "Blogs",
      items: blogs.map((blog) => ({ title: blog.title, href: `/blogs/${blog.slug}` })),
    },
    {
      title: "Experience",
      items: experience.map((company) => ({
        title: company.company,
        href: `/companies/${company.id}`,
      })),
    },
    {
      title: "Projects",
      items: projects.map((project) => ({
        title: project.title,
        href: `/work/${project.id}`,
      })),
    },
  ];

  return (
    <aside
      ref={sidebarRef}
      className="detail-sidebar"
      style={{ "--sidebar-opacity": 0.45 + proximity * 0.55 } as CSSProperties}
    >
      <Link href={landingTabHref(returnTab)} className="sidebar-home">
        ← Back to {tabLabels[returnTab]}
      </Link>
      <nav aria-label="Blogs, companies, and projects">
        {sections.map((section) => (
          <section key={section.title} className="sidebar-section">
            <h2>{section.title}</h2>
            <ul>
              {section.items.map((item) => (
                <li key={item.href}>
                  <SidebarLink
                    title={item.title}
                    href={`${item.href}?view=stories&from=${returnTab}`}
                    active={activePath === item.href}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </aside>
  );
}
