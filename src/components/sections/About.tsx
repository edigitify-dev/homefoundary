import Image from "next/image";
import Link from "next/link";

import { ArrowIcon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-space bg-ivory">
      <div className="site-shell grid items-center gap-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] md:gap-16 lg:gap-[10%]">
        <div data-reveal="copy" className="relative md:order-2">
          <p className="section-label text-ink-soft">About {siteConfig.name}</p>
          <h2 id="about-title" className="section-title mt-5 max-w-xl">
            <RevealText text="Local knowledge." />{" "}<br className="hidden xl:block" />
            <RevealText text="A lasting perspective." start={2} />
          </h2>
          <div data-reveal-detail="" className="mt-6 max-w-lg space-y-4 text-sm leading-[1.85] text-ink-soft sm:text-base">
            <p>
              For over two decades, we&apos;ve worked across South Delhi&apos;s real estate and construction market. We bring development, construction management, financial planning and advisory together under one roof.
            </p>
            <p>
              Our experience with Salcon, Earthz Urban Spaces and Indus Homes informs how we approach each acquisition, collaboration and build.
            </p>
          </div>
          <Link href="/about" className="group mt-7 inline-flex items-center gap-3 border-b border-bronze pb-2 text-sm font-semibold">
            More about us <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </div>
        <figure data-reveal="media" data-reveal-delay="" className="relative mr-3 mb-3 md:order-1 md:mr-5 md:mb-5">
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 border border-bronze/70 md:translate-x-5 md:translate-y-5" />
          <div data-reveal-layer="" className="relative aspect-[5/4] overflow-hidden bg-surface md:aspect-[1/1.04]">
            <Image
              src="/1.jpeg"
              alt="Residential facade with generous balconies and layered greenery"
              fill
              sizes="(min-width: 1024px) 39vw, (min-width: 768px) 44vw, 89vw"
              className="object-cover object-center"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
