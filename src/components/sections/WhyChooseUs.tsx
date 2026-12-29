import Image from "next/image";

import { Icon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { features } from "@/config/homepage";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="approach-title" className="overflow-hidden border-y border-line bg-surface">
      <div className="site-shell section-space grid gap-8 md:grid-cols-[minmax(0,1.07fr)_minmax(0,0.93fr)] md:items-center lg:gap-16">
        <div className="relative isolate flex flex-col">
          <div data-reveal="copy">
            <p className="section-label text-ink-soft">Our approach</p>
            <h2 id="approach-title" className="section-title mt-5 max-w-xl"><RevealText text="Considered at every stage." /></h2>
          </div>
          <div aria-hidden="true" data-reveal="media" data-reveal-delay="" className="relative mt-5 -ml-4 aspect-[16/9] w-[calc(100%+1rem)] max-w-[38rem] md:mt-6 md:-ml-6 md:w-[calc(100%+1.5rem)]">
            <div className="absolute inset-x-[8%] bottom-[10%] border-b border-bronze/45" />
            <div data-reveal-layer="" className="absolute inset-0 overflow-hidden">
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

        <ul className="divide-y divide-espresso/20 border-y border-espresso/20">
          {features.map((feature, index) => (
            <li key={feature.title} data-reveal="card" data-reveal-delay={index || undefined} className="py-5 sm:py-6">
              <div data-reveal-layer="" className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 sm:gap-x-5">
                <div className="grid size-9 place-items-center rounded-full border border-bronze/60 sm:size-11">
                  <Icon name={feature.icon} className="size-6" />
                </div>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight tracking-tight">{feature.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">{feature.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
