import type { ReactNode } from "react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/sections/Footer";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ivory focus:p-3">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
