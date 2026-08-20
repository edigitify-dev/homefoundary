"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

import { stats } from "@/config/homepage";
import { useCountUp } from "@/hooks/use-count-up";
import type { StatItem } from "@/types";

function StatCounter({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const value = useCountUp(stat.value, inView, 1600 + index * 200);
  const isDecimal = !Number.isInteger(stat.value);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex-1 px-8 py-10 text-center first:pl-0 last:pr-0 sm:text-left"
    >
      <p className="font-display text-5xl font-medium text-cream sm:text-6xl">
        {stat.prefix}
        {isDecimal ? value.toFixed(1) : Math.round(value)}
        {stat.suffix}
      </p>
      <p className="mx-auto mt-3 max-w-[12rem] text-sm leading-snug text-cream/60 sm:mx-0">
        {stat.label}
      </p>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 max-w-lg">
          <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-300">
            <span className="h-px w-10 bg-sky-300/70" />
            By the numbers
          </p>
          <h2 className="font-display text-4xl font-medium text-cream sm:text-5xl">
            Results our clients feel, not just read about.
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-cream/10 sm:flex-row sm:divide-x sm:divide-y-0">
          {stats.map((stat, index) => (
            <StatCounter key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
