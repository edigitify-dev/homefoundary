import type { Metadata } from "next";
import Image from "next/image";

import { BrandLogo } from "@/components/layout/brand-logo";
import { siteConfig } from "@/config/site";

import background from "../../../public/illustrations/homepage-hero.webp";

export const metadata: Metadata = {
  title: `Under Construction | ${siteConfig.name}`,
  description: `${siteConfig.name}'s new website is under construction. We'll be online soon.`,
  robots: { index: false, follow: false },
};

export default function ComingSoonPage() {
  return (
    <main className="relative isolate grid min-h-svh overflow-hidden bg-espresso text-ivory" aria-labelledby="coming-soon-heading">
      <Image
        src={background}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-[67%_center] md:object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/95 via-black/45 to-black/65 md:bg-linear-to-r md:from-black/85 md:via-black/45 md:to-black/20"
      />

      <div className="site-shell relative flex flex-col justify-between gap-28 py-7 sm:gap-36 sm:py-10 lg:py-14">
        <BrandLogo className="hero-enter w-52 sm:w-60" />

        <div className="max-w-2xl">
          <h1 id="coming-soon-heading" className="hero-enter text-[clamp(2.8rem,8vw,8rem)] leading-[0.91] tracking-[-0.045em] [--hero-delay:90ms]">
            <span className="block">Under</span>{" "}
            <span className="block italic">construction</span>
          </h1>
          <p className="hero-enter mt-6 max-w-md text-sm leading-[1.8] text-ivory/90 [--hero-delay:170ms] sm:text-base">
            Our new website will be online soon.
          </p>
          <p className="hero-enter mt-10 w-fit border-t border-ivory/35 pt-4 text-xs leading-relaxed text-ivory/80 [--hero-delay:240ms] sm:mt-14">
            South Delhi · Real estate &amp; construction
          </p>
        </div>
      </div>
    </main>
  );
}
