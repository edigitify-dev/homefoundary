import Image from "next/image";
import Link from "next/link";

import { ArrowIcon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-space bg-ivory">
      <div className="site-shell grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[8%]">
        <div data-reveal="copy">
          <p className="section-label text-ink-soft">About {siteConfig.name}</p>
          <h2 id="about-title" className="home-heading mt-5 max-w-xl [text-wrap:initial] lg:text-[clamp(3.5rem,5.1vw,5.2rem)]">
            <span className="block"><RevealText text="Local knowledge." /></span>{" "}
            <span className="block italic text-espresso"><RevealText text="A lasting perspective." start={2} /></span>
          </h2>
          <div data-reveal-detail="" className="mt-6 max-w-lg space-y-4 text-sm leading-[1.85] text-ink-soft sm:text-base">
            <p>
              For over two decades, we&apos;ve worked across South Delhi&apos;s real estate and construction market. We bring development, construction management, financial planning and advisory together under one roof.
            </p>
            <p>
              Our experience with Salcon, Earthz Urban Spaces and Indus Homes informs how we approach each acquisition, collaboration and build.
            </p>
          </div>
          <Link href="/about" className="group mt-7 inline-flex min-h-11 items-center gap-4 border-b border-bronze text-sm font-medium">
            More about us <ArrowIcon className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
        <figure data-reveal="media" data-reveal-delay="" className="relative mr-2 mb-2 sm:mr-4 sm:mb-4">
          <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-bronze/55 sm:translate-x-4 sm:translate-y-4" />
          <div data-reveal-layer="" className="relative aspect-[5/4] overflow-hidden rounded-lg bg-surface lg:aspect-[1/1.05]">
            <Image
              src="/1.jpeg"
              alt="Residential facade with generous balconies and layered greenery"
              fill
              sizes="(min-width: 1440px) 660px, (min-width: 1024px) 49vw, 90vw"
              className="object-cover object-[center_42%]"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
