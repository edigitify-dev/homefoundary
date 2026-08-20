"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { Icon } from "@/components/ui/icons";
import { features } from "@/config/homepage";
import type { FeatureItem } from "@/types";

function FeatureRow({ feature, index }: { feature: FeatureItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex items-start gap-5 px-2 py-8 transition-colors duration-500 sm:gap-7 sm:px-4"
    >
      <span className="font-display text-2xl text-cream/25 transition-colors duration-500 group-hover:text-sky-300 sm:text-3xl">
        0{index + 1}
      </span>

      <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream/5 text-sky-300 ring-1 ring-cream/10 transition-colors duration-500 group-hover:bg-sky-400 group-hover:text-ink">
          <Icon name={feature.icon} className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-display text-xl font-medium text-cream sm:text-2xl">
            {feature.title}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/55">
            {feature.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function WhyChooseUs() {
  return (
    <section className="bg-cream py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <p className="mb-6 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-600">
            <span className="h-px w-10 bg-sky-500" />
            Why choose us
            <span className="h-px w-10 bg-sky-500" />
          </p>
          <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
            Your trusted partner, one roof at a time.
          </h2>
        </div>

        <div className="overflow-hidden rounded-[2.5rem] bg-ink">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-72 sm:h-96 lg:h-auto"
            >
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
                alt="A South Delhi development represented by The Address"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-ink/10 lg:to-ink" />

              <blockquote className="absolute inset-x-8 bottom-8 lg:inset-x-10 lg:bottom-10">
                <p className="font-display text-2xl italic leading-snug text-cream sm:text-3xl">
                  &ldquo;A one-stop shop for every real estate & construction need.&rdquo;
                </p>
              </blockquote>
            </motion.div>

            <div className="divide-y divide-cream/10 px-4 sm:px-8 lg:px-4">
              {features.map((feature, index) => (
                <FeatureRow key={feature.title} feature={feature} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
