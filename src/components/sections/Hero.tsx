import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";

import heroImage from "../../../public/h.png";

export function Hero() {
  return (
    <section id="top" aria-labelledby="home-title" className="bg-ivory">
      <div className="site-shell grid gap-9 pt-10 pb-7 sm:pt-14 sm:pb-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12 lg:pt-9 xl:gap-16">
        <div className="relative py-2 lg:py-14">
          <p className="hero-enter section-label text-ink-soft">South Delhi · Real estate &amp; construction</p>
          <h1 id="home-title" className="hero-enter mt-5 text-[clamp(3rem,6vw,6rem)] leading-[0.98] tracking-[-0.05em] [--hero-delay:70ms] sm:mt-7">
            <span className="block">The art of</span>{" "}
            <span className="block italic">crafting homes.</span>
          </h1>
          <div className="hero-enter mt-6 [--hero-delay:140ms] sm:mt-7">
            <p className="max-w-[29rem] text-sm leading-[1.85] text-ink-soft sm:text-base">
              Thoughtful guidance for landowners and homeowners, from finding the right plot to delivering the finished home.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a href="#contact" className={buttonVariants("primary")}>
                Book a consultation <ArrowIcon className="size-4 shrink-0 -rotate-45" />
              </a>
              <a href="#services" className={buttonVariants("outline")}>
                Explore services
              </a>
            </div>
          </div>
        </div>

        <div className="relative aspect-[6/5] border border-line p-1.5 sm:aspect-[4/3] sm:p-2 lg:aspect-auto lg:min-h-[min(43rem,75svh)] lg:self-stretch">
          <div className="absolute inset-1.5 overflow-hidden bg-surface sm:inset-2">
            <Image
              src={heroImage}
              alt="Contemporary residence with a limestone facade and timber screens"
              fill
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1360px) 660px, (min-width: 1024px) 49vw, 92vw"
              className="hero-image object-cover object-[63%_center]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
