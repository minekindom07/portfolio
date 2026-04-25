import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CursorGlow } from "@/components/CursorGlow";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amir D. | Developer Portfolio",
  description:
    "Full-stack developer specializing in React, Next.js, AWS, and modern web technologies. Building clean, performant, and beautiful digital experiences.",
  keywords: [
    "developer",
    "portfolio",
    "react",
    "next.js",
    "full-stack",
    "web development",
  ],
  authors: [{ name: "Amir D." }],
  openGraph: {
    title: "Amir D. | Developer Portfolio",
    description:
      "Full-stack developer building clean, performant digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground noise-overlay">
        <SmoothScrollProvider>
          <CursorGlow />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
