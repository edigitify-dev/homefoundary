"use client";

import Image from "next/image";
import { useState } from "react";

import { RevealText } from "@/components/ui/reveal-text";
import { integratedServices } from "@/config/homepage";
import { cn } from "@/lib/utils";

export function ExploreProperties() {
  const [active, setActive] = useState(integratedServices[0].id);

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="section-space relative isolate bg-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] lg:h-full">
        <Image
          src="/illustrations/integrated-solutions-background.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[60%_top] opacity-45 [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_72%,transparent)] lg:object-right-top lg:opacity-70"
        />
      </div>
      <div className="site-shell grid gap-y-6 sm:gap-y-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-x-[clamp(2.5rem,4.5vw,4rem)]">
        <div className="grid gap-y-4 lg:contents">
          <div data-reveal="copy">
            <p className="section-label text-ink-soft">Integrated solutions</p>
            <h2 id="solutions-title" className="home-heading mt-5 [text-wrap:initial]">
              <RevealText text="Expertise in" />{" "}
              <span className="block italic text-espresso"><RevealText text="every discipline." start={2} /></span>
            </h2>
          </div>
          <div data-reveal="copy" className="lg:self-end lg:pb-1">
            <p data-reveal-detail="" className="max-w-sm text-sm leading-[1.75] text-ink-soft sm:text-base lg:ml-7">
              The specialist work behind every project, coordinated by one team.
            </p>
          </div>
        </div>

        <ul className="grid overflow-hidden rounded-lg border border-line bg-ivory/95 lg:col-start-2 lg:row-start-2 lg:min-h-[clamp(26rem,37vw,34rem)]">
          {integratedServices.map((solution, index) => {
            const selected = solution.id === active;
            const panelId = `solution-${solution.id}`;

            return (
              <li key={solution.id} data-reveal="card" data-reveal-delay={index || undefined} className="flex flex-col border-b border-line last:border-b-0">
                <h3 data-reveal-layer="" className="flex flex-1 flex-col">
                  <button
                    type="button"
                    onClick={() => setActive(solution.id)}
                    aria-expanded={selected}
                    aria-controls={panelId}
                    className={cn(
                      "group grid min-h-14 w-full flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 text-left font-display text-[clamp(1.2rem,2vw,1.625rem)] leading-tight font-normal transition-colors hover:bg-surface/70 focus-visible:outline-offset-[-3px] sm:min-h-17 sm:px-6 lg:px-7",
                      selected && "bg-surface/65 text-espresso",
                    )}
                  >
                    {solution.title}
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-espresso/25 transition-colors group-aria-expanded:border-espresso group-aria-expanded:bg-espresso group-aria-expanded:text-ivory">
                      <svg viewBox="0 0 20 20" fill="none" className="size-4">
                        <path d="M4 10h12" stroke="currentColor" strokeWidth="1.25" />
                        <path d="M10 4v12" stroke="currentColor" strokeWidth="1.25" className="origin-center group-aria-expanded:scale-y-0 motion-safe:transition-transform" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  aria-hidden={!selected}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none",
                    selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="bg-surface/65 px-4 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6 lg:px-7">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div data-reveal="media" data-reveal-delay="" className="relative aspect-[5/4] rounded-lg bg-surface md:aspect-[8/5] lg:col-start-1 lg:row-start-2 lg:aspect-auto">
          <div aria-hidden="true" className="absolute inset-0 grid overflow-hidden rounded-lg">
            {integratedServices.map((solution) => (
              <div key={solution.id} data-active={solution.id === active} className="exchange-panel overflow-hidden bg-surface">
                <div data-panel-image="" className="absolute inset-0 overflow-hidden">
                  <Image
                    src={solution.image}
                    alt=""
                    fill
                    sizes="(min-width: 1408px) 40rem, (min-width: 1024px) 45vw, 92vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
