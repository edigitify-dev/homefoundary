"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

const paragraphs = [
  "The Address is a trusted real estate and construction company with over two decades of industry experience. With a strong foundation in South Delhi's dynamic property market, we provide comprehensive solutions across real estate development, construction management, financial planning, project execution, and advisory services.",
  "Our experience has been shaped through associations with reputed organizations such as Salcon (a venture of Saluja Construction), Earthz Urban Spaces, and Indus Homes — giving us a deep understanding of procurement, finance, construction activities, residential development, and the evolving needs of the South Delhi real estate market.",
];

const lineVariants = {
  hidden: { y: "100%" },
  visible: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.1]);
  const ruleScale = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  return (
    <section ref={sectionRef} id="about" className="relative bg-cream py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <motion.div style={{ scale: imageScale }} className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1400&q=80"
                alt="The Address team reviewing a construction project"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mt-[-3.5rem] ml-6 w-fit rounded-2xl border border-ink/10 bg-cream px-6 py-5 shadow-[0_20px_60px_-25px_rgba(28,33,38,0.35)] sm:ml-10"
          >
            <p className="font-display text-3xl text-ink">20+</p>
            <p className="mt-1 max-w-[14rem] text-xs uppercase tracking-[0.2em] text-ink-soft">
              Years of trusted guidance
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-600"
          >
            <span className="h-px w-10 bg-sky-500" />
            About The Address
          </motion.p>

          <h2 className="max-w-lg font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
            A one-stop solution
            <br />
            for real estate & construction.
          </h2>

          <motion.div
            style={{ scaleX: ruleScale }}
            className="my-9 h-px w-full origin-left bg-ink/15"
          />

          <div className="max-w-md space-y-6">
            {paragraphs.map((paragraph) => (
              <div key={paragraph} className="overflow-hidden">
                <motion.p
                  variants={lineVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="text-base leading-relaxed text-ink-soft"
                >
                  {paragraph}
                </motion.p>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 flex gap-10"
          >
            <div>
              <p className="font-display text-2xl text-ink">3</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ink-soft">Legacy associations</p>
            </div>
            <div>
              <p className="font-display text-2xl text-ink">4</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ink-soft">Core services</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
