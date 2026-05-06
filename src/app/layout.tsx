import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://serhiivalko.dev"),
  title: {
    default: "Serhii Valko · Frontend Engineer",
    template: "%s · Serhii Valko",
  },
  description:
    "Frontend Engineer with 5+ years shipping React, React Native, and TypeScript across FinTech, HealthTech, and SaaS. Building AI-augmented engineering workflows.",
  keywords: [
    "Serhii Valko",
    "Frontend Engineer",
    "React",
    "React Native",
    "TypeScript",
    "Next.js",
    "AI-augmented engineering",
    "Germany",
    "Remote",
  ],
  authors: [{ name: "Serhii Valko", url: "https://github.com/hii24" }],
  creator: "Serhii Valko",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://serhiivalko.dev",
    siteName: "Serhii Valko",
    title: "Serhii Valko · Frontend Engineer",
    description:
      "Frontend Engineer with 5+ years shipping React, React Native, and TypeScript. AI-augmented workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Serhii Valko · Frontend Engineer",
    description:
      "Frontend Engineer · React · TypeScript · AI-augmented workflows",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground selection:bg-accent/30 selection:text-foreground">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
