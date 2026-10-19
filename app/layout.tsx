import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://the-jeremiah-portfolio.vercel.app"),
  title: "Jeremiah Manalang — Systems Developer & Computer Engineer",
  description: "Systems Developer and Computer Engineer building enterprise applications, full-stack systems, automation tools, IoT solutions, and software-hardware integrations.",
  keywords: ["Systems Developer", "Computer Engineer", "Laravel Developer", "Vue.js Developer", "Next.js Developer", "IoT Developer", "Manila"],
  alternates: { canonical: "/" },
  openGraph: { title: "Jeremiah Manalang — Systems Developer & Computer Engineer", description: "Enterprise applications, full-stack systems, automations, IoT, and software-hardware integrations.", url: "/", siteName: "Jeremiah Manalang", images: [{ url: "/images/jeremiah-manalang.png", width: 1200, height: 1200, alt: "Jeremiah Manalang" }], type: "website" },
  twitter: { card: "summary_large_image", title: "Jeremiah Manalang — Systems Developer & Computer Engineer", description: "Enterprise software, full-stack systems, automation, and IoT.", images: ["/images/jeremiah-manalang.png"] },
  icons: {
    icon: "/code.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Analytics />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
