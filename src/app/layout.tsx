import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Intro from "@/components/Intro";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kai — Art Director & Brand Designer.",
  description:
    "Kai — арт-директор и графический дизайнер из Алматы. Специализация: брендинг и визуальные коммуникации.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
