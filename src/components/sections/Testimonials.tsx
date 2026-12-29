"use client";

import { useState } from "react";

import { ArrowIcon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { testimonials } from "@/config/homepage";

const controlClass = "grid size-11 place-items-center rounded-xs border border-espresso/35 transition-colors hover:border-espresso hover:bg-ivory";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  function step(direction: number) {
    setIndex((current) => (current + direction + total) % total);
  }

  return (
    <section aria-labelledby="testimonials-title" className="section-space border-t border-line bg-surface">
      <div className="site-shell grid gap-9 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
        <div data-reveal="copy">
          <p className="section-label text-ink-soft">Client stories</p>
          <h2 id="testimonials-title" className="section-title mt-5 max-w-sm"><RevealText text="In our clients’ words." /></h2>
        </div>

        <div data-reveal="copy" data-reveal-delay="" className="border-t border-bronze/65 pt-6 md:border-t-0 md:border-l md:pt-1 md:pl-9 lg:pl-12">
          <div className="grid" aria-live="polite">
            {testimonials.map((testimonial, quoteIndex) => (
              <figure
                key={testimonial.id}
                aria-hidden={quoteIndex !== index}
                data-active={quoteIndex === index}
                className="exchange-panel flex flex-col bg-surface"
              >
                <blockquote data-panel-copy="" className="max-w-3xl font-display text-[clamp(1.85rem,3.6vw,3.45rem)] leading-[1.14] font-bold tracking-tight">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption data-panel-copy="" className="mt-6 text-sm text-ink-soft">
                  <span className="block font-semibold text-ink">{testimonial.name}</span>
                  <span className="mt-1 block">{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
            <button type="button" aria-label="Previous testimonial" className={controlClass} onClick={() => step(-1)}>
              <ArrowIcon className="size-4 rotate-180" />
            </button>
            <button type="button" aria-label="Next testimonial" className={controlClass} onClick={() => step(1)}>
              <ArrowIcon className="size-4" />
            </button>
            <span aria-hidden="true" className="ml-2 text-xs font-medium tracking-widest tabular-nums text-ink-soft">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
