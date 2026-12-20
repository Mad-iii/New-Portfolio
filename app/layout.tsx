import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import HashLinks from "@/components/HashLinks";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://mahdsadiq.vercel.app"),
  title: "Mahd Sadiq | ML, LLM apps and automation that can be checked",
  description:
    "AI undergraduate building ML services, LLM apps and automation where numbers are computed in code and outputs are verified before they ship.",
  openGraph: {
    title: "Mahd Sadiq | ML, LLM apps and automation that can be checked",
    description: "ML services, LLM apps and automation, built so every claim has a check.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body data-theme="paper" suppressHydrationWarning className="bg-bg font-sans text-fg antialiased">
        <Providers>{children}</Providers>
        <HashLinks />
      </body>
    </html>
  );
}