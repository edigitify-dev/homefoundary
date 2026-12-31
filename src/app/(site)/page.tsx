import Image from "next/image";
import Link from "next/link";

import { About } from "@/components/sections/About";
import { CTA } from "@/components/sections/CTA";
import { ExploreProperties } from "@/components/sections/ExploreProperties";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ArrowIcon } from "@/components/ui/icons";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

import courtyardBanner from "../../../public/illustrations/homepage-courtyard-banner.webp";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Hero />
      <div className="home-content">
        <Stats />
        <About />
        <figure id="courtyard-banner" className="site-shell pb-[clamp(2.75rem,6.5vw,6rem)]">
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-surface sm:aspect-[2/1]">
            <Image
              src={courtyardBanner}
              alt="Frangipani tree in a sunlit sandstone courtyard framed by timber screens"
              fill
              placeholder="blur"
              sizes="(min-width: 1408px) 1280px, 91vw"
              className="object-cover object-[42%_center] sm:object-center"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-6 border-b border-line py-1.5 sm:py-2.5">
            <span className="py-2 text-xs font-medium text-ink-soft sm:text-sm">Courtyard residence concept</span>
            <Link href="/projects" className="group inline-flex min-h-11 items-center gap-2.5 text-sm font-medium text-espresso underline-offset-4 hover:underline">
              Explore projects
              <ArrowIcon className="size-4 -rotate-45 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </figcaption>
        </figure>
        <Services />
        <ExploreProperties />
        <WhyChooseUs />
        <FeaturedProjects />
        <Testimonials />
        <CTA />
      </div>
    </>
  );
}
