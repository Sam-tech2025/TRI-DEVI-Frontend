import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/ThemeProvider/ThemeProvider";
import RootClientWrapper from "./RootClientWrapper";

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
  title: "Tri Devi – The Cosmic Fusion",
  description:
    "Experience Tri Devi – the fusion of creation, preservation, and destruction. A cinematic cosmic web experience built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: [
    "Tri Devi",
    "Maa Kali",
    "Maa Lakshmi",
    "Maa Saraswati",
    "3D Web Experience",
    "Next.js",
    "MERN",
    "Cosmic Web Design",
  ],
  authors: [{ name: "Sumangal Dey" }],
  icons: { icon: "/assets/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} text-white antialiased`}
      >
        <ThemeProvider>
          {/* Client-side animations, video, and sound are handled here */}
          <RootClientWrapper>{children}</RootClientWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
