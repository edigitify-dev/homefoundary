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
        <div data-reveal="copy" className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-12">
          <div>
            <p className="section-label text-ink-soft">Our legacy</p>
            <h2 id="legacy-title" className="section-title mt-5 max-w-3xl"><RevealText text="Experience behind the work." /></h2>
          </div>
          <p data-reveal-detail="" className="max-w-md text-sm leading-[1.85] text-ink-soft sm:text-base">
            Three associations helped shape our approach to development, construction and property advisory.
          </p>
        </div>

        <ul className="mt-9 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0 lg:mt-13">
          {legacyPartners.map((partner, index) => (
            <li key={partner.id} data-reveal="card" data-reveal-delay={index || undefined} className="flex min-w-0 flex-col py-6 md:px-5 md:first:pl-0 md:last:pr-0 lg:px-8 lg:py-8">
              <div data-reveal-layer="" className="flex grow flex-col">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{partner.category}</p>
                <h3 className="mt-2.5 font-display text-3xl leading-tight tracking-tight lg:text-4xl">{partner.name}</h3>
                <p className="mt-3 max-w-md grow text-sm leading-[1.75] text-ink-soft">{partner.description}</p>
                <p className="mt-5 border-t border-line pt-4 text-sm text-ink-soft">
                  <strong className="font-semibold text-ink">{partner.stat}</strong> · {partner.statLabel}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
