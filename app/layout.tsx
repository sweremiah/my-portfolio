import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "sonner";
import { ModalProvider } from "@/context/ModalContext";

export const metadata: Metadata = {
  title: "Jeremiah Manalang — Systems Developer",
  description: "Jr. Systems Developer building clean systems that scale. Based in Manila, Philippines.",
  icons: {
    icon: "/code.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ModalProvider>
          {children}
        </ModalProvider>
        <Analytics />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
