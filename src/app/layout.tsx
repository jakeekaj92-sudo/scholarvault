import type { Metadata, Viewport } from "next";
import type React from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/toast-provider";

export const metadata: Metadata = {
  title: {
    default: "ScholarVault | Academic Research Repository",
    template: "%s | ScholarVault"
  },
  description:
    "Upload, organize, search, preview, cite, and download research papers, theses, lecture notes, datasets, and academic documents.",
  keywords: [
    "research repository",
    "academic archive",
    "student research",
    "PDF research library",
    "thesis management",
    "datasets"
  ],
  openGraph: {
    title: "ScholarVault",
    description: "A premium research archive platform for academic materials.",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fbfb" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1420" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <ToastProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
