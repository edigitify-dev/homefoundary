import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";

import { siteConfig } from "@/config/site";

import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const timeless = localFont({
  src: [
    { path: "./fonts/Timeless.ttf", weight: "400" },
    { path: "../../public/THE HOME FOUNDRY final files/Timeless-Bold_1 (2).ttf", weight: "700" },
  ],
  variable: "--font-timeless",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${timeless.variable} h-full antialiased`}
    >
      <body className="font-sans flex min-h-full flex-col bg-ivory text-ink">
        {children}
      </body>
    </html>
  );
}
