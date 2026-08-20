"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { legacyPartners } from "@/config/homepage";
import { cn } from "@/lib/utils";

export function FeaturedProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(legacyPartners.length - 1, Math.floor(latest * legacyPartners.length));
    setActive((prev) => (prev === index ? prev : index));
  });

  const activeProject = legacyPartners[active];

  return (
    <section id="legacy" className="bg-cream py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-600">
              <span className="h-px w-10 bg-sky-500" />
              Our legacy
            </p>
            <h2 className="max-w-xl font-display text-4xl font-medium text-ink sm:text-5xl">
              Two decades shaped by three legacy organizations.
            </h2>
          </div>
          <p className="font-display text-lg text-ink">
            0{active + 1}
            <span className="text-ink-soft/40"> / 0{legacyPartners.length}</span>
          </p>
        </div>

        <div ref={containerRef} className="relative lg:h-[240vh]">
          <div className="grid grid-cols-1 gap-14 lg:sticky lg:top-28 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
            <ul className="border-t border-ink/10">
              {legacyPartners.map((project, index) => {
                const isActive = index === active;
                return (
                  <li key={project.id} className="border-b border-ink/10">
                    <button
                      type="button"
                      onMouseEnter={() => setActive(index)}
                      className="group flex w-full items-baseline gap-5 py-7 text-left"
                    >
                      <span
                        className={cn(
                          "font-display text-lg transition-colors duration-500",
                          isActive ? "text-sky-600" : "text-ink-soft/30",
                        )}
                      >
                        0{index + 1}
                      </span>
                      <span className="flex-1">
                        <span
                          className={cn(
                            "block font-display text-2xl transition-colors duration-500 sm:text-3xl",
                            isActive ? "text-ink" : "text-ink-soft/40",
                          )}
                        >
                          {project.name}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block text-xs uppercase tracking-[0.2em] transition-colors duration-500",
                            isActive ? "text-sky-600" : "text-ink-soft/30",
                          )}
                        >
                          {project.category}
                        </span>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.span
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                              className="block overflow-hidden"
                            >
                              <span className="mt-4 block max-w-sm text-sm leading-relaxed text-ink-soft">
                                {project.description}
                              </span>
                              <span className="mt-5 flex items-center gap-6">
                                <span className="flex items-baseline gap-2">
                                  <span className="font-display text-2xl text-ink">{project.stat}</span>
                                  <span className="text-xs uppercase tracking-[0.15em] text-ink-soft">
                                    {project.statLabel}
                                  </span>
                                </span>
                                <Link
                                  href="#contact"
                                  className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-sky-600"
                                >
                                  Get In Touch
                                  <span aria-hidden>&rarr;</span>
                                </Link>
                              </span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink lg:aspect-auto lg:h-[64vh]">
              <AnimatePresence>
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeProject.image}
                    alt={activeProject.name}
                    fill
                    priority
                    sizes="(min-width: 1024px) 48vw, 90vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-cream/25" />

              <span className="pointer-events-none absolute bottom-8 left-8 text-xs font-medium uppercase tracking-[0.3em] text-cream/80">
                {activeProject.category}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
