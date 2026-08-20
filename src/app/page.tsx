import { About } from "@/components/sections/About";
import { DVSNetworkCTA } from "@/components/sections/CTA";
import { ExploreProperties } from "@/components/sections/ExploreProperties";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <WhyChooseUs />
      <ExploreProperties />
      <FeaturedProjects />
      <Services />
      <Testimonials />
      <DVSNetworkCTA />
    </>
  );
}
