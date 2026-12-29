import Image from "next/image";

import { RevealText } from "@/components/ui/reveal-text";
import { legacyPartners } from "@/config/homepage";

export function FeaturedProjects() {
  return (
    <section id="legacy" aria-labelledby="legacy-title" className="section-space relative isolate bg-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 md:h-3/4">
        <Image
          src="/illustrations/legacy-background.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right-top opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_52%,transparent)] md:opacity-40"
        />
      </div>
      <div className="site-shell">
        <div data-reveal="copy" className="grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)] lg:gap-12">
          <div>
            <p className="section-label text-ink-soft">Our legacy</p>
            <h2 id="legacy-title" className="home-heading mt-5 max-w-4xl [text-wrap:initial]">
              <RevealText text="Experience" />{" "}
              <span className="block italic text-espresso"><RevealText text="behind the work." start={1} /></span>
            </h2>
          </div>
          <p data-reveal-detail="" className="max-w-sm pb-1 text-sm leading-[1.85] text-ink-soft sm:text-base">
            Three associations helped shape our approach to development, construction and property advisory.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 sm:mt-12 md:grid-cols-3 lg:gap-5">
          {legacyPartners.map((partner, index) => (
            <li key={partner.id} data-reveal="card" data-reveal-delay={index || undefined} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-ivory/90 p-5 sm:p-6 lg:p-8">
              <div data-reveal-layer="" className="flex grow flex-col">
                <p className="section-label text-ink-soft">{partner.category}</p>
                <h3 className="mt-3 font-display text-[clamp(1.8rem,2.8vw,3.05rem)] leading-[1.03] tracking-tight">{partner.name}</h3>
                <p className="mt-4 max-w-md grow text-sm leading-[1.75] text-ink-soft">{partner.description}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2 border-t border-line pt-4 text-sm text-ink-soft">
                  <strong className="font-display text-xl font-normal text-espresso">{partner.stat}</strong>
                  <span>{partner.statLabel}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
