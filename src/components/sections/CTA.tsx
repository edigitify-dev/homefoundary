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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src="/illustrations/contact-background.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right opacity-75"
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-espresso via-espresso/50 to-espresso/30 lg:bg-linear-to-r lg:from-espresso lg:via-espresso/30 lg:to-espresso/10" />
      <div className="site-shell section-space grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-[8%]">
        <div data-reveal="copy">
          <p className="section-label text-ivory/80">Contact</p>
          <h2 id="contact-title" className="home-heading mt-5 [text-wrap:initial]">
            <RevealText text="Start your" />{" "}
            <span className="block text-surface italic"><RevealText text="project." start={2} /></span>
          </h2>
          <a href={siteConfig.phoneHref} data-reveal-detail="" className="mt-5 inline-flex min-h-11 items-center gap-3 border-b border-ivory/45 text-sm font-medium">
            {siteConfig.phone} <ArrowIcon className="size-3.5 -rotate-45" />
          </a>
        </div>

        <div data-reveal="copy" data-reveal-delay="" className="grid min-w-0 max-w-lg gap-4 rounded-lg border border-ivory/25 bg-espresso/85 p-5 sm:gap-5 sm:p-7 lg:max-w-none">
          <div data-reveal-detail="" className="min-w-0">
            <label htmlFor="inquiry-project" className="block text-sm font-medium text-ivory/90">Project type</label>
            <div className="relative mt-2">
              <select
                id="inquiry-project"
                value={project}
                onChange={(event) => setProject(event.target.value)}
                className="h-12 w-full appearance-none rounded-xs border border-ivory/45 bg-espresso pr-8 pl-3 text-sm text-ivory transition-colors [color-scheme:dark] hover:border-ivory"
              >
                <option value="">General enquiry</option>
                {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
              </select>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2">
                <path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <a href={emailHref} data-reveal-detail="" className={buttonVariants("secondary", "group justify-between whitespace-nowrap")}>
            Open email draft <ArrowIcon className="size-4 shrink-0 -rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
        </div>
      </div>
    </section>
  );
}
