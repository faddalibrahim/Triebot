import type { Metadata, Viewport } from "next";
import { Google_Sans, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner"
import "./globals.css";


const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  adjustFontFallback: false,
  fallback: ["system-ui", "arial"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://triebot.faddal.dev"),
  title: { default: "Triebot", template: "%s · Triebot" },
  description: "The word game Ghost, against a bot that almost never loses.",
  openGraph: {
    title: "Triebot: Don’t finish the word",
    description: "The word game Ghost, against a bot that almost never loses.",
    url: "https://triebot.faddal.dev",
    siteName: "Triebot",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Triebot: Don’t finish the word",
    description: "The word game Ghost, against a bot that almost never loses.",
  },
};

export const viewport: Viewport = {
  themeColor: "#181A20",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${googleSans.variable} ${geistMono.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-neo-bg"
        >
          Skip to content
        </a>
        <Toaster theme="dark" position="top-center" duration={2000} closeButton />
        {children}
      </body>
    </html>
  );
}
