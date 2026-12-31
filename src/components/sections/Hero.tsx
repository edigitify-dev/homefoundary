import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { buttonVariants } from "@/components/ui/button";
import { HomePreloader } from "@/components/ui/home-preloader";
import { ArrowIcon } from "@/components/ui/icons";

import heroImage from "../../../public/illustrations/homepage-hero-roofline.webp";

const heroImageSizes = "(min-width: 1024px) calc(100vw - 2rem), 66rem";

export function Hero() {
  return (
    <section id="top" aria-labelledby="home-title" className="home-hero min-h-svh bg-ivory p-2.5 sm:p-4">
      <HomePreloader />
      <noscript><span className="home-intro-fallback" hidden /></noscript>
      <div className="hero-stage relative isolate flex min-h-[max(30rem,calc(100svh-1.25rem))] overflow-hidden rounded-sm bg-ivory text-ivory sm:min-h-[max(30rem,calc(100svh-2rem))] md:rounded-lg lg:min-h-[max(30rem,calc(100svh-3.25rem))]">
        <div
          className="hero-photo-reveal absolute inset-0 overflow-hidden bg-espresso"
          style={{ "--hero-photo-ratio": heroImage.width / heroImage.height } as CSSProperties}
        >
          <div className="hero-scene">
            <Image
              src={heroImage}
              alt="Architectural concept of a sandstone residence with softly lit interiors at dusk"
              fill
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              sizes={heroImageSizes}
              className="object-cover"
            />
            <div className="absolute top-[42.05%] left-1/2 -translate-x-1/2 -translate-y-full sm:top-[42.75%]">
              <h1 id="home-title" className="hero-headline text-center text-[clamp(2.6rem,7.2vw,8.25rem)] leading-[0.9] tracking-[-0.055em] whitespace-nowrap">
                <span className="block text-[0.78em]">The art of</span>{" "}
                <span className="block">crafting homes.</span>
              </h1>
            </div>
            <div aria-hidden="true" className="hero-building-mask pointer-events-none absolute inset-0">
              <Image
                src={heroImage}
                alt=""
                fill
                loading="eager"
                placeholder="blur"
                sizes={heroImageSizes}
                className="object-cover"
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-linear-to-t from-black/95 via-black/55 to-transparent md:h-[43%] md:via-black/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/75 via-black/50 via-40% to-transparent"
          />
        </div>
        <div aria-hidden="true" className="hero-intro pointer-events-none absolute inset-0 z-10 hidden items-center gap-x-[0.12em] whitespace-nowrap font-display text-[clamp(1.8rem,5.5vw,5.3rem)] leading-none font-bold tracking-tight text-ink motion-safe:grid">
          <span className="col-start-1 row-start-1 justify-self-end">Home</span>
          <span className="col-start-3 row-start-1 justify-self-start">Foundryy</span>
        </div>

        <div className="site-shell relative flex items-end py-7 sm:py-9 lg:py-10">
          <div className="hero-copy flex w-full flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label text-ivory/90">South Delhi · Real estate &amp; construction</p>
              <p className="mt-2 max-w-[27rem] text-sm leading-[1.75] text-ivory/95 sm:text-base">
                Thoughtful guidance for landowners and homeowners, from finding the right plot to delivering the finished home.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 md:justify-end">
              <Link href="/consultation" className={buttonVariants("secondary")}>
                Book a consultation <ArrowIcon className="size-4 shrink-0 -rotate-45" />
              </Link>
              <a href="#services" className={buttonVariants("outline", "border-ivory/55 bg-black/20 text-ivory hover:border-ivory hover:bg-ivory/15")}>
                Explore services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
