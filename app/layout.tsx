import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  title: "Mahd Sadiq | AI automation for marketing agencies",
  description:
    "I build white-label AI systems for marketing agencies: automated client reporting, lead follow-up and creative pipelines.",
  openGraph: {
    title: "Mahd Sadiq | AI automation for marketing agencies",
    description: "White-label AI systems for agencies. Reporting, lead follow-up, creative pipelines.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f4f5f7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body data-theme="paper" className="bg-bg font-sans text-fg antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}