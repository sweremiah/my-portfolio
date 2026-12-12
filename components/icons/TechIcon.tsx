import type { ComponentType } from "react";
import { Clock, Code2, Database, Webhook } from "lucide-react";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiArduino,
  SiC,
  SiClaude,
  SiCplusplus,
  SiEspressif,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGoogleappsscript,
  SiHuggingface,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPwa,
  SiPython,
  SiPytorch,
  SiRaspberrypi,
  SiReact,
  SiRoboflow,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
  SiYolo,
} from "react-icons/si";

type IconComponent = ComponentType<{
  size?: number | string;
  className?: string;
  "aria-hidden"?: boolean;
}>;

type TechIconEntry = {
  icon: IconComponent;
  colorClass: string;
};

const TECH_ICON_MAP: Record<string, TechIconEntry> = {
  // Frontend
  JavaScript: {
    icon: SiJavascript,
    colorClass: "text-[#D4A017] dark:text-[#F7DF1E]",
  },
  TypeScript: { icon: SiTypescript, colorClass: "text-[#3178C6]" },
  "Vue.js": { icon: SiVuedotjs, colorClass: "text-[#4FC08D]" },
  React: { icon: SiReact, colorClass: "text-[#0891B2] dark:text-[#61DAFB]" },
  "Next.js": { icon: SiNextdotjs, colorClass: "text-ink" },
  "Tailwind CSS": { icon: SiTailwindcss, colorClass: "text-[#06B6D4]" },
  PWA: { icon: SiPwa, colorClass: "text-[#5A0FC8] dark:text-[#9D6BFF]" },
  // Backend
  Firebase: {
    icon: SiFirebase,
    colorClass: "text-[#D97706] dark:text-[#FFCA28]",
  },
  "Cloud Firestore": { icon: Database, colorClass: "text-[#F5820D]" },
  PHP: { icon: SiPhp, colorClass: "text-[#777BB4]" },
  Laravel: { icon: SiLaravel, colorClass: "text-[#FF2D20]" },
  MySQL: { icon: SiMysql, colorClass: "text-[#4479A1] dark:text-[#5FA0D0]" },
  "REST APIs": { icon: Webhook, colorClass: "text-[#10B981]" },
  // Automation & Delivery
  Git: { icon: SiGit, colorClass: "text-[#F05032]" },
  GitHub: { icon: SiGithub, colorClass: "text-ink" },
  "Cron Jobs": { icon: Clock, colorClass: "text-[#6366F1]" },
  "Google Apps Script": {
    icon: SiGoogleappsscript,
    colorClass: "text-[#4285F4]",
  },
  // Embedded & IoT
  Arduino: { icon: SiArduino, colorClass: "text-[#00979D]" },
  ESP32: { icon: SiEspressif, colorClass: "text-[#E7352C]" },
  "Raspberry Pi": { icon: SiRaspberrypi, colorClass: "text-[#C51A4A]" },
  C: { icon: SiC, colorClass: "text-[#00599C] dark:text-[#659AD2]" },
  "C++": { icon: SiCplusplus, colorClass: "text-[#00599C] dark:text-[#659AD2]" },
  // AI & Computer Vision
  Python: { icon: SiPython, colorClass: "text-[#3776AB] dark:text-[#4B8BBE]" },
  PyTorch: { icon: SiPytorch, colorClass: "text-[#EE4C2C]" },
  YOLO: { icon: SiYolo, colorClass: "text-[#00B4D8]" },
  Roboflow: {
    icon: SiRoboflow,
    colorClass: "text-[#6706CE] dark:text-[#A855F7]",
  },
  // AI Tools
  "ChatGPT Codex": { icon: RiOpenaiFill, colorClass: "text-[#10A37F]" },
  Claude: { icon: SiClaude, colorClass: "text-[#D97757]" },
  "Hugging Face": {
    icon: SiHuggingface,
    colorClass: "text-[#D97706] dark:text-[#FFD21E]",
  },
};

export default function TechIcon({
  name,
  size = 13,
}: {
  name: string;
  size?: number;
}) {
  const entry = TECH_ICON_MAP[name];
  const Icon = entry?.icon ?? Code2;
  const colorClass = entry?.colorClass ?? "text-muted";

  return (
    <Icon
      size={size}
      aria-hidden={true}
      className={`shrink-0 ${colorClass}`}
    />
  );
}
