import type { ComponentType } from "react";
import {
  Clock,
  Code2,
  Database,
  Webhook,
} from "lucide-react";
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

const TECH_ICON_MAP: Record<string, IconComponent> = {
  // Frontend
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Vue.js": SiVuedotjs,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  PWA: SiPwa,
  // Backend
  Firebase: SiFirebase,
  "Cloud Firestore": Database,
  PHP: SiPhp,
  Laravel: SiLaravel,
  MySQL: SiMysql,
  "REST APIs": Webhook,
  // Automation & Delivery
  Git: SiGit,
  GitHub: SiGithub,
  "Cron Jobs": Clock,
  "Google Apps Script": SiGoogleappsscript,
  // Embedded & IoT
  Arduino: SiArduino,
  ESP32: SiEspressif,
  "Raspberry Pi": SiRaspberrypi,
  C: SiC,
  "C++": SiCplusplus,
  // AI & Computer Vision
  Python: SiPython,
  PyTorch: SiPytorch,
  YOLO: SiYolo,
  Roboflow: SiRoboflow,
  // AI Tools
  "ChatGPT Codex": RiOpenaiFill,
  Claude: SiClaude,
  "Hugging Face": SiHuggingface,
};

export default function TechIcon({
  name,
  size = 13,
}: {
  name: string;
  size?: number;
}) {
  const Icon = TECH_ICON_MAP[name] ?? Code2;
  return (
    <Icon
      size={size}
      aria-hidden={true}
      className="shrink-0 text-muted transition-colors group-hover:text-ink"
    />
  );
}
