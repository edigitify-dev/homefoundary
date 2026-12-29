import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon, Icon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { stats } from "@/config/homepage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About ${siteConfig.name}`,
  description: `Learn how ${siteConfig.name} brings local knowledge, development, and construction together for projects across South Delhi.`,
};

const approach = [
  {
    title: "Understand the site",
    description: "We start with the property, its neighbourhood, and what the owner wants to achieve. Those details shape the options worth pursuing.",
    icon: "compass",
  },
  {
    title: "Plan the work",
    description: "We bring legal, financial, and construction input into the same conversation so scope, budget, and approvals can be considered together.",
    icon: "shield",
  },
  {
    title: "Stay coordinated",
    description: "We keep owners, consultants, and project teams aligned as decisions turn into drawings, schedules, and work on site.",
    icon: "handshake",
  },
] as const;

export default function AboutPage() {
  const [experience] = stats;

  return (
    <>
      <ScrollReveal />
      <section id="top" aria-labelledby="about-heading" className="border-b border-line bg-ivory">
        <div className="site-shell grid items-center gap-10 py-10 sm:py-14 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-9 lg:gap-[8%] lg:py-16">
          <div>
            <p className="hero-enter section-label text-ink-soft">About {siteConfig.name}</p>
            <h1 id="about-heading" className="hero-enter mt-5 text-[clamp(3.1rem,6.15vw,6.15rem)] leading-[0.95] tracking-[-0.055em] [--hero-delay:80ms]">
              <span className="block">Rooted here.</span>{" "}
              <span className="block text-espresso">Built to last.</span>
            </h1>
            <p className="hero-enter mt-6 max-w-[26rem] text-sm leading-[1.85] text-ink-soft [--hero-delay:150ms] sm:text-base">
              We bring property advice, development, and construction together for homeowners and landowners across South Delhi.
            </p>
            <a
              href="#our-story"
              className="hero-enter group mt-7 inline-flex min-h-11 items-center gap-3 border-b border-bronze text-sm font-semibold [--hero-delay:215ms]"
            >
              Read our story
              <ArrowIcon className="size-4 rotate-90 motion-safe:transition-transform motion-safe:group-hover:translate-y-1" />
            </a>
            <dl className="hero-enter mt-10 flex max-w-[26rem] items-end gap-4 border-t border-line pt-5 [--hero-delay:275ms] lg:mt-14 lg:pt-6">
              <dt className="order-2 max-w-32 pb-1 text-xs font-medium leading-relaxed text-ink-soft">{experience.label}</dt>
              <dd className="font-display text-5xl leading-none tracking-tight text-espresso">
                {experience.prefix}{experience.value.toLocaleString("en-IN")}{experience.suffix}
              </dd>
            </dl>
          </div>

          <figure className="hero-enter relative pb-6 pl-3 [--hero-delay:120ms] sm:pl-5">
            <div aria-hidden="true" className="absolute inset-x-0 top-5 bottom-10 border border-bronze/60" />
            <div className="relative aspect-[1/1.04] overflow-hidden bg-surface">
              <Image
                src="/illustrations/about-residence.webp"
                alt="Sandstone residence with timber screens and planted terraces"
                fill
                sizes="(min-width: 1408px) 650px, (min-width: 768px) 49vw, 92vw"
                fetchPriority="high"
                loading="eager"
                className="hero-image object-cover"
              />
            </div>
            <figcaption className="absolute right-0 bottom-0 text-xs text-ink-soft">South Delhi residence concept</figcaption>
          </figure>
        </div>
      </section>

      <section id="our-story" aria-labelledby="story-heading" className="section-space bg-surface">
        <div className="site-shell grid items-center gap-9 md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-[9%]">
          <div data-reveal="copy" className="md:order-2">
            <p className="section-label text-ink-soft">Our story</p>
            <h2 id="story-heading" className="section-title mt-5">
              <RevealText text="Experience across the build." />
            </h2>
            <div data-reveal-detail="" className="mt-6 max-w-xl space-y-4 text-sm leading-[1.85] text-ink-soft sm:text-base">
              <p>
                Our experience with Salcon, Earthz Urban Spaces, and Indus Homes spans property acquisition, finance, development, and construction. It taught us how decisions made early can shape the entire build.
              </p>
              <p>
                At {siteConfig.name}, we bring those disciplines together. Whether an owner is weighing a collaboration, acquiring a plot, or planning a home, we help connect the decisions about land, budget, approvals, and construction.
              </p>
            </div>
            <Link href="/#legacy" className="group mt-6 inline-flex min-h-11 items-center gap-3 border-b border-bronze text-sm font-semibold">
              Explore our legacy
              <ArrowIcon className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </div>

          <div data-reveal="media" data-reveal-delay="" className="min-w-0 border border-bronze/45 p-1.5 sm:p-2">
            <div data-reveal-layer="" className="relative aspect-[5/4] overflow-hidden bg-ivory">
              <Image
                src="/illustrations/about-materials.webp"
                alt="Stone and timber samples, architectural drawings, and a folded paper model on a worktable"
                fill
                sizes="(min-width: 1408px) 640px, (min-width: 768px) 47vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="section-space bg-ivory">
        <div className="site-shell">
          <div data-reveal="copy" className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_auto]">
            <h2 id="approach-heading" className="section-title">
              <RevealText text="How we work." />
            </h2>
            <Link href="/#services" className="group inline-flex min-h-11 w-fit items-center gap-3 border-b border-bronze text-sm font-semibold">
              View our services
              <ArrowIcon className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </div>

          <ol className="mt-8 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0 lg:mt-12">
            {approach.map(({ title, description, icon }, index) => (
              <li key={title} data-reveal="card" data-reveal-delay={index || undefined} className="py-7 md:px-5 md:first:pl-0 md:last:pr-0 lg:px-8 lg:py-9">
                <div data-reveal-layer="">
                  <Icon name={icon} className="size-9 text-espresso" />
                  <h3 className="mt-5 text-3xl leading-tight tracking-tight">{title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-[1.75] text-ink-soft">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-contact-heading" className="bg-espresso text-ivory">
        <div data-reveal="copy" className="site-shell flex flex-wrap items-center justify-between gap-6 py-10 sm:py-14">
          <h2 id="about-contact-heading" className="text-[clamp(2.35rem,4.7vw,4.15rem)] leading-none tracking-tight">
            <RevealText text="Let’s talk about your project." />
          </h2>
          <Link href="/#contact" className={buttonVariants("secondary")}>
            Book a consultation <ArrowIcon className="size-4 -rotate-45" />
          </Link>
        </div>
      </section>
    </>
  );
}
