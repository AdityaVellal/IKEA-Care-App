import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IKEA Care — Your Furniture Care Assistant",
  description:
    "AI-powered repair orchestration assistant integrated into the IKEA ecosystem. Diagnose issues, find spare parts, and book technicians.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body
        className="min-h-full flex items-center justify-center bg-[#0a0a0a]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
