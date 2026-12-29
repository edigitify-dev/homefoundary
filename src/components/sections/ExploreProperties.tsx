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
      <div className="site-shell grid gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
        <div data-reveal="copy">
          <p className="section-label text-ink-soft">Integrated solutions</p>
          <h2 id="solutions-title" className="section-title mt-5 max-w-xl"><RevealText text="Expertise in every discipline." /></h2>
          <p data-reveal-detail="" className="mt-5 max-w-lg text-sm leading-[1.85] text-ink-soft sm:text-base">
            The specialist work behind every project, coordinated by one team.
          </p>

          <ul className="mt-7 border-t border-line sm:mt-9">
            {integratedServices.map((solution, index) => {
              const selected = solution.id === active;
              const panelId = `solution-${solution.id}`;

              return (
                <li key={solution.id} data-reveal="card" data-reveal-delay={index || undefined} className="border-b border-line">
                  <h3 data-reveal-layer="">
                    <button
                      type="button"
                      onClick={() => setActive(solution.id)}
                      aria-expanded={selected}
                      aria-controls={panelId}
                      className={cn(
                        "flex min-h-12 w-full items-center justify-between gap-4 border-l-2 py-3 pr-3 pl-3 text-left font-display text-xl font-bold transition-colors hover:bg-surface/50 sm:pl-4 sm:text-2xl",
                        selected ? "border-bronze bg-surface/40" : "border-transparent",
                      )}
                    >
                      {solution.title}
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4 shrink-0">
                        <path d={selected ? "M4 10h12" : "M4 10h12M10 4v12"} stroke="currentColor" strokeWidth="1.25" />
                      </svg>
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
                      <p className="border-l-2 border-bronze bg-surface/40 px-3 pb-4 text-sm leading-relaxed text-ink-soft sm:px-4">
                        {solution.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal="media" data-reveal-delay="" className="relative aspect-[5/4] border border-line p-1.5 md:aspect-[8/5] lg:aspect-[5/4] lg:p-2">
          <div aria-hidden="true" className="absolute inset-1.5 grid overflow-hidden bg-surface lg:inset-2">
            {integratedServices.map((solution) => (
              <div key={solution.id} data-active={solution.id === active} className="exchange-panel overflow-hidden bg-surface">
                <div data-panel-image="" className="absolute inset-0 overflow-hidden">
                  <Image
                    src={solution.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 48vw, 92vw"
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
