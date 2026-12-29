"use client";

import { usePathname } from "next/navigation";
import type { RoomVariant } from "@/components/editorial/DeveloperRoomHero";
import LandingFooter from "@/components/editorial/LandingFooter";

type FooterConfig = {
  variant: RoomVariant;
  showQuote: boolean;
  showTabletop: boolean;
};

function getFooterConfig(pathname: string | null): FooterConfig {
  if (!pathname || pathname === "/") {
    return { variant: "home", showQuote: true, showTabletop: true };
  }
  if (pathname === "/projects") {
    return { variant: "workbench", showQuote: false, showTabletop: true };
  }
  if (pathname === "/experiences" || pathname === "/experience") {
    return { variant: "office", showQuote: false, showTabletop: true };
  }
  if (pathname === "/college") {
    return { variant: "classroom", showQuote: false, showTabletop: true };
  }
  return { variant: "home", showQuote: false, showTabletop: false };
}

export default function Footer() {
  const pathname = usePathname();
  const { variant, showQuote, showTabletop } = getFooterConfig(pathname);

  return (
    <LandingFooter
      variant={variant}
      showQuote={showQuote}
      showTabletop={showTabletop}
    />
  );
}
