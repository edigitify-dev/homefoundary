"use client";

import Image from "next/image";
import { type KeyboardEvent, useEffect, useState } from "react";

import { ArrowIcon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { services } from "@/config/homepage";

export function Services() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    function selectLinkedService() {
      const match = services.findIndex(({ id }) => window.location.hash === `#${id}`);
      if (match >= 0) setActive(match);
    }

    const frame = window.requestAnimationFrame(selectLinkedService);
    window.addEventListener("hashchange", selectLinkedService);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", selectLinkedService);
    };
  }, []);

  function handleTabKeys(event: KeyboardEvent<HTMLDivElement>) {
    let next: number;
    switch (event.key) {
      case "ArrowUp":
        next = (active - 1 + services.length) % services.length;
        break;
      case "ArrowDown":
        next = (active + 1) % services.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = services.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActive(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='tab']")[next]?.focus();
  }

  return (
    <section id="services" aria-labelledby="services-title" className="section-space mx-2.5 overflow-hidden rounded-lg bg-espresso text-ivory sm:mx-4">
      <div className="site-shell">
        <div data-reveal="copy" className="grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] lg:gap-12">
          <div>
            <p className="section-label text-ivory/80">Our services</p>
            <h2 id="services-title" className="home-heading mt-5 [text-wrap:initial]">
              <span className="block"><RevealText text="From the first plot" /></span>{" "}
              <span className="block italic text-surface"><RevealText text="to the final detail." start={4} /></span>
            </h2>
          </div>
          <p data-reveal-detail="" className="max-w-sm pb-1 text-sm leading-[1.85] text-ivory/85 sm:text-base">
            Explore the ways we can help, whether you&apos;re buying, partnering or ready to build.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-center lg:gap-10">
          <div
            role="tablist"
            aria-label="Explore our services"
            aria-orientation="vertical"
            onKeyDown={handleTabKeys}
            className="grid gap-1 rounded-lg border border-ivory/20 bg-ivory/5 p-1.5 sm:p-2"
          >
            {services.map((service, index) => (
              <button
                key={service.id}
                id={`service-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls={service.id}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                data-reveal="card"
                data-reveal-delay={index || undefined}
                className="group grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-md border border-transparent px-3.5 py-3 text-left text-sm leading-snug font-medium text-ivory/85 transition-colors hover:bg-ivory/8 hover:text-ivory aria-selected:border-ivory/20 aria-selected:bg-ivory/12 aria-selected:text-ivory sm:min-h-16 sm:px-4 sm:text-base"
              >
                <span data-reveal-layer="">{service.title}</span>
                <ArrowIcon className="size-4 shrink-0 opacity-55 group-hover:opacity-100 group-aria-selected:-rotate-45 group-aria-selected:opacity-100 motion-safe:transition-[transform,opacity]" />
              </button>
            ))}
          </div>
          <div data-reveal="media" data-reveal-delay="">
            <div className="grid overflow-hidden rounded-lg bg-ink">
              {services.map((service, index) => (
                <article
                  key={service.id}
                  id={service.id}
                  role="tabpanel"
                  aria-labelledby={`service-tab-${service.id}`}
                  aria-hidden={active !== index}
                  inert={active !== index}
                  tabIndex={active === index ? 0 : -1}
                  data-active={active === index}
                  className="exchange-panel isolate flex min-h-[25rem] min-w-0 flex-col justify-end overflow-hidden bg-ink focus-visible:outline-offset-[-4px] sm:min-h-[29rem] lg:min-h-[33rem]"
                >
                  <div data-panel-image="" className="absolute inset-0 -z-20 overflow-hidden">
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(min-width: 1440px) 800px, (min-width: 1024px) 60vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/65 to-transparent" />
                  <div className="px-5 py-5 sm:px-7 sm:py-7 lg:px-9">
                    <div data-panel-copy="" className="grid gap-3">
                      <h3 className="font-display text-[clamp(1.9rem,3.3vw,3.4rem)] leading-[1.08] tracking-tight">{service.title}</h3>
                      <p className="max-w-[56ch] text-sm leading-[1.7] text-ivory/90">{service.description}</p>
                      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ivory/90">
                        {service.points.map((point) => (
                          <li key={point} className="flex items-center gap-2 before:size-1 before:shrink-0 before:bg-surface">{point}</li>
                        ))}
                    </ul>
                  </div>
                  <div className="mt-4 border-t border-ivory/35 pt-2">
                      <a href="#contact" className="group inline-flex min-h-10 items-center gap-3 text-sm font-medium underline-offset-4 hover:underline">
                      Discuss your project <ArrowIcon className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
