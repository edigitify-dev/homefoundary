"use client";

import { useState } from "react";

import { ArrowIcon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { testimonials } from "@/config/homepage";

const controlClass = "grid size-11 place-items-center rounded-full border border-espresso/30 transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory sm:size-12";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  function step(direction: number) {
    setIndex((current) => (current + direction + total) % total);
  }

  return (
    <section aria-labelledby="testimonials-title" className="section-space border-t border-line bg-surface/65">
      <div className="site-shell">
        <div className="grid gap-6 rounded-lg border border-line bg-ivory p-5 sm:gap-9 sm:p-9 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:gap-12 lg:p-14">
          <div data-reveal="copy">
            <p className="section-label text-ink-soft">Client stories</p>
            <h2 id="testimonials-title" className="section-title mt-4 max-w-[13ch]">
              <RevealText text="In our clients’ words." />
            </h2>
          </div>

          <div data-reveal="copy" data-reveal-delay="" className="min-w-0 border-t border-bronze/55 pt-6 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-12">
            <div className="grid" aria-live="polite">
              {testimonials.map((testimonial, quoteIndex) => (
                <figure
                  key={testimonial.id}
                  aria-hidden={quoteIndex !== index}
                  data-active={quoteIndex === index}
                  className="exchange-panel flex min-w-0 flex-col bg-ivory"
                >
                  <blockquote data-panel-copy="" className="max-w-3xl font-display text-[clamp(1.8rem,3.75vw,3.8rem)] leading-[1.13] font-normal tracking-tight text-espresso italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption data-panel-copy="" className="mt-6 text-sm text-ink-soft sm:mt-8">
                    <span className="block font-medium text-ink">{testimonial.name}</span>
                    <span className="mt-1 block">{testimonial.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8">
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
      </div>
    </section>
  );
}
