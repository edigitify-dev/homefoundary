"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { siteConfig } from "@/config/site";

export function DVSNetworkCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-cream py-32 lg:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] bg-sky-300/40 blur-[90px] animate-blob"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[24rem] w-[24rem] bg-sand-300/40 blur-[90px] animate-blob [animation-delay:-6s]"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <p className="mb-6 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-600">
          <span className="h-px w-10 bg-sky-500" />
          The Address Network
          <span className="h-px w-10 bg-sky-500" />
        </p>

        <motion.h2
          style={{ scale, opacity }}
          className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl lg:text-6xl"
        >
          Ready to find an address that defines your legacy?
        </motion.h2>

        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
          Whether you&apos;re buying, selling, or building a partnership with our
          network of agents and developers, our team responds within one business day.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <Link href={`mailto:${siteConfig.email}`} className={buttonVariants("primary")}>
              Get In Touch
            </Link>
          </MagneticButton>
          <Link href={siteConfig.phoneHref} className={buttonVariants("outline")}>
            {siteConfig.phone}
          </Link>
        </div>
      </div>
    </section>
  );
}
