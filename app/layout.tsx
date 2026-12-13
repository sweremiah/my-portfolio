import type { Metadata } from "next";
import {
  Caveat,
  DM_Sans,
  Geist_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "sonner";
import Providers from "@/components/Providers";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans-body",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-name-script",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-jeremiah-portfolio.vercel.app"),
  title: "Jeremiah Manalang — Systems Developer & Computer Engineer",
  description:
    "Systems Developer and Computer Engineer building enterprise applications, full-stack systems, automation tools, IoT solutions, and software-hardware integrations.",
  keywords: [
    "Systems Developer",
    "Computer Engineer",
    "Laravel Developer",
    "Vue.js Developer",
    "Next.js Developer",
    "IoT Developer",
    "Manila",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jeremiah Manalang — Systems Developer & Computer Engineer",
    description:
      "Enterprise applications, full-stack systems, automations, IoT, and software-hardware integrations.",
    url: "/",
    siteName: "Jeremiah Manalang",
    images: [
      {
        url: "/images/jeremiah-manalang.png",
        width: 1200,
        height: 1200,
        alt: "Jeremiah Manalang",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeremiah Manalang — Systems Developer & Computer Engineer",
    description: "Enterprise software, full-stack systems, automation, and IoT.",
    images: ["/images/jeremiah-manalang.png"],
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${dmSans.variable} ${instrumentSerif.variable} ${caveat.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#0a0a0b" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-canvas text-ink font-sans antialiased">
        <Providers>{children}</Providers>
        <Analytics />
        <Toaster
          position="bottom-right"
          toastOptions={{
            className:
              "!bg-surface !text-ink !border !border-line !font-sans !text-sm !shadow-sm",
          }}
        />
      </body>
    </html>
  );
}
