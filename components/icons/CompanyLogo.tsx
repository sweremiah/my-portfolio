import Image from "next/image";
import WilconLogo from "@/components/icons/WilconLogo";

type CompanyLogoProps = {
  id: string;
  size?: number;
};

const logoFiles: Record<string, string> = {
  "devcon-manila": "/images/logos/devcon-manila.png",
  "aboitiz-foods": "/images/logos/aboitiz-foods.png",
  "schneider-electric": "/images/logos/schneider-electric.png",
  "manna-app": "/images/logos/manna.svg",
  "excel-mapping": "/images/logos/excel-mapping.svg",
  koetts: "/images/logos/koetts.svg",
  adu: "/images/logos/adamson-logo.png",
  ipsa: "/images/logos/ipsa-logo.png",
};

export default function CompanyLogo({ id, size = 18 }: CompanyLogoProps) {
  if (id === "wilcon") {
    return <WilconLogo size={size} />;
  }

  const src = logoFiles[id];
  if (!src) return null;

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px]"
    >
      <Image
        src={src}
        alt=""
        width={size * 2}
        height={size * 2}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
