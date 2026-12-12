"use client";

import { motion } from "framer-motion";
import { Cpu, Eye, Layout, Server, Sparkles, Workflow } from "lucide-react";
import TechIcon from "@/components/icons/TechIcon";
import { useSound } from "@/components/SoundProvider";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { techStack } from "@/data/portfolio";

const stackEntries = Object.entries(techStack);

const stackCategoryIcons: Record<string, typeof Layout> = {
  Frontend: Layout,
  Backend: Server,
  "Automation & Delivery": Workflow,
  "Embedded & IoT": Cpu,
  "AI & Computer Vision": Eye,
  "AI Tools": Sparkles,
};

export default function LanguagesToolsList() {
  const { play } = useSound();

  return (
    <div className="px-5 sm:px-6">
      <dl className="m-0 space-y-0.5 p-0">
        {stackEntries.map(([category, items], rowIdx) => {
          const CategoryIcon = stackCategoryIcons[category] ?? Layout;
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.34,
                delay: rowIdx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => play("tick", -1.5)}
              className="group -mx-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-md px-2 py-1.5 transition-colors duration-200 hover:bg-soft/45"
            >
              <dt className="m-0 flex min-w-0 items-center gap-2.5">
                <span className="flex w-5 shrink-0 items-center justify-center text-muted transition-colors duration-200 group-hover:text-ink">
                  <CategoryIcon
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[14px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink">
                  {category}
                </span>
              </dt>

              <dd className="m-0 flex flex-wrap items-center justify-end gap-2.5">
                {items.map((tool, toolIdx) => (
                  <Tooltip key={tool} delayDuration={100}>
                    <TooltipTrigger asChild>
                      <motion.span
                        tabIndex={0}
                        role="img"
                        aria-label={tool}
                        onMouseEnter={() => play("tick", toolIdx * 0.7)}
                        onFocus={() => play("tick", toolIdx * 0.7)}
                        whileHover={{ y: -2, scale: 1.18 }}
                        whileFocus={{ y: -2, scale: 1.18 }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 22,
                        }}
                        className="inline-flex cursor-default items-center justify-center rounded p-0.5 grayscale opacity-55 transition-[filter,opacity] duration-300 ease-out group-hover:grayscale-0 group-hover:opacity-100 focus-visible:grayscale-0 focus-visible:opacity-100"
                      >
                        <TechIcon name={tool} size={16} />
                      </motion.span>
                    </TooltipTrigger>
                    <TooltipContent side="top" sideOffset={6}>
                      {tool}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </dd>
            </motion.div>
          );
        })}
      </dl>
    </div>
  );
}
