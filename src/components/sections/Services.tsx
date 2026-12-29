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
    <section id="services" aria-labelledby="services-title" className="section-space border-y border-line bg-surface/60">
      <div className="site-shell grid items-start gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12 xl:gap-[6%]">
        <div>
          <div data-reveal="copy">
            <p className="section-label text-ink-soft">Our services</p>
            <h2 id="services-title" className="section-title mt-5 max-w-xl"><RevealText text="From the first plot to the final detail." /></h2>
            <p data-reveal-detail="" className="mt-5 max-w-sm text-sm leading-[1.85] text-ink-soft sm:text-base">
              Explore the ways we can help, whether you&apos;re buying, partnering or ready to build.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Explore our services"
            aria-orientation="vertical"
            onKeyDown={handleTabKeys}
            className="mt-7 grid divide-y divide-line border-y border-line sm:mt-9"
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
                className="group relative grid min-h-[3.75rem] grid-cols-[1.35rem_minmax(0,1fr)_auto] items-center gap-2.5 border-l-2 border-transparent px-3 py-3 text-left text-ink-soft transition-colors hover:bg-ivory/55 aria-selected:border-bronze aria-selected:bg-ivory aria-selected:text-ink sm:gap-4 sm:px-4"
              >
                <span data-reveal-layer="" aria-hidden="true" className="text-[0.65rem] font-semibold tracking-widest tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span data-reveal-layer="" className="font-display text-xl leading-[1.16] font-bold sm:text-2xl">{service.title}</span>
                <ArrowIcon className="size-4 shrink-0 transition-transform group-aria-selected:-rotate-45 motion-reduce:transition-none sm:size-5" />
              </button>
            ))}
          </div>
        </div>

        <div data-reveal="media" data-reveal-delay="" className="border border-line bg-ivory p-1.5 sm:p-2">
          <div className="grid overflow-hidden bg-ivory">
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
                className="exchange-panel flex min-w-0 flex-col bg-ivory focus-visible:outline-offset-[-3px]"
              >
                <div data-panel-image="" className="relative aspect-[3/2] overflow-hidden bg-surface sm:aspect-[16/9]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width: 1360px) 740px, (min-width: 1024px) 58vw, 93vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative flex grow flex-col items-start gap-3 px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
                  <div data-panel-copy="" className="grid gap-3">
                    <h3 className="font-display text-[clamp(1.8rem,3vw,3rem)] leading-[1.08] tracking-tight">{service.title}</h3>
                    <p className="max-w-[55ch] text-sm leading-[1.7] text-ink-soft">{service.description}</p>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink-soft">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-center gap-2 before:size-1 before:shrink-0 before:bg-bronze">{point}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-auto w-full border-t border-line pt-3">
                    <a href="#contact" className="group inline-flex min-h-9 items-center gap-2 text-sm font-semibold decoration-bronze underline-offset-4 hover:underline">
                      Discuss your project <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
