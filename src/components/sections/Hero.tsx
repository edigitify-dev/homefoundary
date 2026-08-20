"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const headlineLines = ["Real Estate & Construction,", "Done Right"];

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
            backgroundImage: "url(/h.png)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/40 via-transparent to-transparent" />
      </motion.div>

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
        className="relative z-10 w-full px-6 pt-20 lg:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-200"
        >
          <span className="h-px w-10 bg-sky-300/70" />
          20+ Years in South Delhi Real Estate
        </motion.p>

        <h1 className="max-w-6xl font-display text-[7.5vw] font-medium leading-[1.05] text-cream sm:text-[5.2vw] lg:text-[3.6vw]">
          {(() => {
            let wordIndex = 0;
            return headlineLines.map((line) => (
              <span key={line} className="block">
                {line.split(" ").map((word) => {
                  const i = wordIndex++;
                  return (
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
                  );
                })}
              </span>
            ));
          })()}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-sm leading-relaxed text-cream/70 sm:text-base"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link href="#services" className={buttonVariants("secondary")}>
            Explore Our Services
          </Link>
          <Link
            href="#contact"
            className={buttonVariants("outline", "border-cream/30 text-cream hover:border-cream hover:bg-cream/10")}
          >
            Book a Consultation
          </Link>
        </motion.div>
      </motion.div>

    </section>
  );
}
