/**
 * app/layout.tsx
 * Root layout component for the Next.js application.
 * Provides global styles, fonts, and metadata configuration.
 */

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteUrl } from "@/lib/public-site";
import PublicLayout from "./components/PublicLayout";
import "./globals.css";
import "./components/marketing/marketing.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Only marketing pages and existing tenant landing pages opt into indexing.
  robots: { index: false, follow: false },
  title: {
    default: "KinesisIQ Inc.",
    template: "%s | KinesisIQ Inc.",
  },
  description:
    "Governed predictive intelligence from KinesisIQ and Aporia. Connect real-world signals, anticipate emerging conditions and check the evidence before acting.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" suppressHydrationWarning>
      <head>
        {/* 
          Safe use of dangerouslySetInnerHTML: 
          - Static, hardcoded script (no user input)
          - Only adds dark mode class to document element
          - No XSS risk as content is not user-generated
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.documentElement.classList.add('dark');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}
      >
        <PublicLayout>{children}</PublicLayout>
        <Analytics />
      </body>
    </html>
  );
}
