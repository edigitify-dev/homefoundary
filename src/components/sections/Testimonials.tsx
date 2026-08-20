"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { testimonials } from "@/config/homepage";
import { cn } from "@/lib/utils";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center justify-center gap-1 text-sand-300">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  const current = testimonials[index];

  return (
    <section className="relative isolate overflow-hidden bg-ink py-28 lg:py-36">
      <AnimatePresence>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 -z-10"
        >
          <Image
            src={current.background}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-ink/80" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/50" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-ink)_85%)]" />

      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-10">
        <p className="mb-6 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-300">
          <span className="h-px w-10 bg-sky-300/70" />
          Client stories
          <span className="h-px w-10 bg-sky-300/70" />
        </p>
        <h2 className="mx-auto max-w-xl font-display text-4xl font-medium text-cream sm:text-5xl">
          Trusted by landowners, investors & partners.
        </h2>

        <div className="relative mt-16 min-h-[19rem] sm:min-h-[16rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Stars count={current.rating} />

              <blockquote className="mx-auto mt-6 max-w-2xl font-display text-2xl italic leading-snug text-cream sm:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-7 flex items-center justify-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-cream/25">
                  <Image src={current.image} alt={current.name} fill sizes="44px" className="object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-cream">{current.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-cream/50">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-14 flex items-center justify-center gap-3 sm:gap-4">
          {testimonials.map((testimonial, i) => (
            <button
              key={testimonial.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial from ${testimonial.name}`}
              className="relative shrink-0 overflow-hidden rounded-full transition-all duration-500"
              style={{
                width: i === index ? 52 : 40,
                height: i === index ? 52 : 40,
              }}
            >
              <Image src={testimonial.image} alt={testimonial.name} fill sizes="52px" className="object-cover" />
              <span
                className={cn(
                  "absolute inset-0 rounded-full ring-2 transition-all duration-500",
                  i === index ? "ring-sky-300" : "ring-transparent",
                )}
              />
              <span
                className={cn(
                  "absolute inset-0 bg-ink transition-opacity duration-500",
                  i === index ? "opacity-0" : "opacity-50 hover:opacity-20",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
