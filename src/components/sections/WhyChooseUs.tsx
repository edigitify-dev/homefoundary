import Image from "next/image";

import { Icon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { features } from "@/config/homepage";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="approach-title" className="section-space overflow-hidden border-y border-line bg-surface/75">
      <div className="site-shell grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-[7%]">
        <div className="min-w-0">
          <div data-reveal="copy">
            <p className="section-label text-ink-soft">Our approach</p>
            <h2 id="approach-title" className="home-heading mt-5 max-w-xl [text-wrap:initial]">
              <RevealText text="Considered" />{" "}
              <span className="block italic text-espresso"><RevealText text="at every stage." start={1} /></span>
            </h2>
          </div>
          <div aria-hidden="true" data-reveal="media" data-reveal-delay="" className="relative mt-5 aspect-[2/1] max-w-2xl lg:mt-10">
            <div data-reveal-layer="" className="absolute inset-0 overflow-hidden rounded-lg bg-linear-to-t from-ivory/60 to-transparent">
              <Image
                src="/illustrations/courtyard-maquette.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 49vw, (min-width: 768px) 54vw, 95vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {features.map((feature, index) => (
            <li key={feature.title} data-reveal="card" data-reveal-delay={index || undefined} className="min-w-0 bg-ivory px-5 py-6 sm:px-6 sm:py-7 lg:px-7 lg:py-8">
              <div data-reveal-layer="" className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 sm:grid-cols-1 sm:gap-y-5">
                <div className="grid size-10 place-items-center rounded-full border border-bronze/50 text-espresso sm:size-12">
                  <Icon name={feature.icon} className="size-7" />
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.45rem,2.15vw,2rem)] leading-[1.06] tracking-tight">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:mt-3">{feature.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
