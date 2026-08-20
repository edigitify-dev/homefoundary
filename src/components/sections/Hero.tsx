"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const headline = "Homes That Define Legacy";

const wordVariants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { duration: 1, delay: 0.5 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.28]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-ink"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/40 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ rotate: ringRotate }}
        aria-hidden
        className="pointer-events-none absolute -right-[18vw] -top-[18vw] hidden h-[55vw] w-[55vw] rounded-full border border-sky-300/20 md:block"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[6vw] top-[10vh] hidden h-40 w-40 rounded-full bg-sky-400/25 blur-3xl animate-float md:block"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[8vh] left-[8vw] hidden h-52 w-52 rounded-full bg-sand-400/20 blur-3xl animate-float-slow md:block"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 lg:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-200"
        >
          <span className="h-px w-10 bg-sky-300/70" />
          Boutique Real Estate House
        </motion.p>

        <h1 className="max-w-4xl font-display text-[13vw] font-medium leading-[1.05] text-cream sm:text-[9vw] lg:text-[6.4vw]">
          {headline.split(" ").map((word, i) => (
            <span
              key={word}
              className="-mb-[0.18em] mr-[0.28em] inline-block overflow-hidden pb-[0.18em] align-top"
            >
              <motion.span
                custom={i}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-md text-base leading-relaxed text-cream/70 sm:text-lg"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link href="#properties" className={buttonVariants("secondary")}>
            Explore Properties
          </Link>
          <Link
            href="#contact"
            className={buttonVariants("outline", "border-cream/30 text-cream hover:border-cream hover:bg-cream/10")}
          >
            Book a Consultation
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-10 right-6 z-10 hidden flex-col items-center gap-3 lg:right-10 lg:flex"
      >
        <span className="rotate-90 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.35em] text-cream/60">
          Scroll
        </span>
        <span className="relative h-16 w-px overflow-hidden bg-cream/20">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-1/2 bg-sky-300"
          />
        </span>
      </motion.div>
    </section>
  );
}
