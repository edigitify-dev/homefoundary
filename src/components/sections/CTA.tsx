"use client";

import Image from "next/image";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { services } from "@/config/homepage";
import { siteConfig } from "@/config/site";

export function CTA() {
  const [project, setProject] = useState("");
  const service = services.find(({ id }) => id === project);
  const subject = service ? `Project enquiry — ${service.title}` : "Project enquiry";
  const body = [
    `Hello ${siteConfig.name},`,
    "",
    `I'd like to talk about my project.${service ? ` I'm interested in ${service.title}.` : ""}`,
    "",
    "Project location:",
    "What I'm planning:",
    "Preferred timeline:",
  ].join("\r\n");
  const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-espresso text-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/illustrations/contact-background.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[right_28%] opacity-40 [mask-image:linear-gradient(to_bottom,black_42%,transparent)]"
        />
      </div>
      <div className="site-shell grid items-center gap-4 py-6 sm:gap-5 sm:py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
        <div data-reveal="copy">
          <h2 id="contact-title" className="text-[clamp(2rem,3.7vw,3.5rem)] leading-none tracking-tight"><RevealText text="Start your project." /></h2>
          <a href={siteConfig.phoneHref} className="mt-1 inline-flex min-h-8 items-center gap-2 text-sm text-ivory/85 underline-offset-4 hover:text-ivory hover:underline">
            {siteConfig.phone} <ArrowIcon className="size-3.5 -rotate-45" />
          </a>
        </div>

        <div data-reveal="copy" data-reveal-delay="" className="grid min-w-0 gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-3">
          <div data-reveal-detail="" className="min-w-0">
            <label htmlFor="inquiry-project" className="block text-xs font-medium text-ivory/90">Project type</label>
            <div className="relative mt-1.5">
              <select
                id="inquiry-project"
                value={project}
                onChange={(event) => setProject(event.target.value)}
                className="h-11 w-full appearance-none rounded-xs border border-ivory/45 bg-espresso pr-8 pl-3 text-sm text-ivory transition-colors [color-scheme:dark] hover:border-ivory"
              >
                <option value="">General enquiry</option>
                {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
              </select>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2">
                <path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <a href={emailHref} data-reveal-detail="" className={buttonVariants("secondary", "group min-h-11 justify-between whitespace-nowrap sm:justify-center")}>
            Open email draft <ArrowIcon className="size-4 shrink-0 -rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
        </div>
      </div>
    </section>
  );
}
