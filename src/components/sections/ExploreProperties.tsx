"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { integratedServices } from "@/config/homepage";

function SolutionCard({ solution, index }: { solution: (typeof integratedServices)[number]; index: number }) {
  return (
    <div className="group relative h-[70vh] w-[82vw] shrink-0 overflow-hidden rounded-[2rem] sm:w-[46vw] lg:h-[65vh] lg:w-[30vw]">
      <Image
        src={solution.image}
        alt={solution.title}
        fill
        sizes="(min-width: 1024px) 30vw, 80vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />

      <span className="absolute right-6 top-6 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-ink">
        {solution.tag}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-7">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-sky-200">
          Integrated Service 0{index + 1}
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium text-cream">{solution.title}</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/80">{solution.description}</p>
      </div>
    </div>
  );
}

export function ExploreProperties() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(1600);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      setDistance(Math.max(trackWidth - window.innerWidth, 0));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="relative bg-cream"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-16">
        <div className="mx-auto mb-10 flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-6 lg:px-10">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-sky-600">
              <span className="h-px w-10 bg-sky-500" />
              Our solutions
            </p>
            <h2 className="max-w-lg font-display text-4xl font-medium text-ink sm:text-5xl">
              Every discipline your project needs, under one roof.
            </h2>
          </div>
          <Link href="#contact" className={buttonVariants("outline")}>
            Get In Touch
          </Link>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex gap-6 pl-6 lg:gap-8 lg:pl-10">
          {integratedServices.map((solution, index) => (
            <SolutionCard key={solution.id} solution={solution} index={index} />
          ))}
          <div className="w-6 shrink-0 lg:w-10" aria-hidden />
        </motion.div>

        <div className="mx-auto mt-10 w-full max-w-7xl px-6 lg:px-10">
          <div className="h-px w-full bg-ink/10">
            <motion.div style={{ width: progressWidth }} className="h-px bg-sky-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
