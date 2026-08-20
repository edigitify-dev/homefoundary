"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { services } from "@/config/homepage";
import type { ServiceItem } from "@/types";

function ServiceRow({ service, index }: { service: ServiceItem; index: number }) {
  const reversed = index % 2 === 1;
  const clipFrom = reversed ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";

  return (
    <div className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
      <div className={reversed ? "lg:order-2" : ""}>
        <motion.div
          initial={{ clipPath: clipFrom }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="relative aspect-[5/4] overflow-hidden rounded-[2rem]"
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(min-width: 1024px) 44vw, 90vw"
            className="object-cover"
          />
        </motion.div>
      </div>

      <div className={reversed ? "lg:order-1" : ""}>
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-6xl text-sky-200"
        >
          {service.index}
        </motion.span>

        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 font-display text-3xl font-medium text-ink sm:text-4xl"
        >
          {service.title}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base"
        >
          {service.description}
        </motion.p>

        <ul className="mt-6 space-y-3">
          {service.points.map((point, i) => (
            <motion.li
              key={point}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="flex items-center gap-3 text-sm text-ink-soft"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                  <path
                    d="M2.5 6.2L5 8.7L9.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {point}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="services" ref={sectionRef} className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto mb-4 max-w-xl text-center">
          <p className="mb-6 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-600">
            <span className="h-px w-10 bg-sky-500" />
            Our core services
            <span className="h-px w-10 bg-sky-500" />
          </p>
          <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
            Full-service, from planning to handover.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-ink/10 lg:block">
            <motion.div
              style={{ scaleY: lineScale }}
              className="h-full w-full origin-top bg-sky-500"
            />
          </div>
          <div className="divide-y divide-ink/10 lg:pl-10">
            {services.map((service, index) => (
              <ServiceRow key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
