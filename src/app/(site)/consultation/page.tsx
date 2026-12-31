import type { Metadata } from "next";

import { ConsultationForm } from "./consultation-form";
import { ArrowIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Book a Consultation | ${siteConfig.name}`,
  description: `Discuss your property plans, home build, or development project with ${siteConfig.name}.`,
};

export default function ConsultationPage() {
  const email = siteConfig.email.endsWith(".example") ? undefined : siteConfig.email;

  return (
    <section id="top" aria-labelledby="consultation-heading" className="bg-ivory">
      <div className="site-shell grid gap-8 py-10 sm:gap-10 sm:py-14 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1fr)] lg:gap-[8%] lg:py-17">
        <div className="hero-enter">
          <h1 id="consultation-heading" className="text-[clamp(3.1rem,6.2vw,6.25rem)] leading-[0.92] tracking-[-0.045em]">
            Book a <span className="block text-espresso">consultation.</span>
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-[1.8] text-ink-soft sm:mt-6 sm:text-base">
            Whether you’re exploring a plot or ready to build, tell us where you are and what you’d like to achieve.
          </p>
          <a href={siteConfig.phoneHref} className="group mt-4 inline-flex min-h-11 items-center gap-2.5 border-b border-bronze text-sm font-medium text-espresso sm:mt-5">
            Call {siteConfig.phone}
            <ArrowIcon className="size-4 -rotate-45 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </a>
        </div>

        <ConsultationForm email={email} />
      </div>
    </section>
  );
}
