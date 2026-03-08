import type { Metadata } from "next";
import { Syne, DM_Mono, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "Shabir Ahmad — Full-Stack & Mobile Architect",
  description:
    "Building production-ready applications with React Native, Next.js, and the MERN stack. Designing mission-critical systems and fault-tolerant cloud functions that scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${dmMono.variable} ${libreBaskerville.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
