import { About } from "@/components/sections/About";
import { CTA } from "@/components/sections/CTA";
import { ExploreProperties } from "@/components/sections/ExploreProperties";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Hero />
      <div className="home-content">
        <Stats />
        <About />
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
