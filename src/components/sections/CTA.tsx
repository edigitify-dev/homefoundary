"use client";

import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { ProjectTypeSelect } from "@/components/ui/project-type-select";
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
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-[#f1e9dd] text-espresso">
      <div className="site-shell grid gap-4 py-6 sm:py-7 md:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)] md:items-center md:gap-8">
        <div data-reveal="copy">
          <h2 id="contact-title" className="text-[clamp(1.8rem,3vw,2.65rem)] leading-[1.05] tracking-tight">
            <RevealText text="Start your project." />
          </h2>
          <a href={siteConfig.phoneHref} data-reveal-detail="" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-bronze/70 underline-offset-4 hover:decoration-espresso">
            {siteConfig.phone} <ArrowIcon className="size-3.5 -rotate-45" />
          </a>
        </div>

        <div data-reveal="copy" data-reveal-delay="" className="grid min-w-0 gap-3 min-[34rem]:grid-cols-[minmax(0,1fr)_auto] min-[34rem]:items-end">
          <div data-reveal-detail="" className="min-w-0">
            <label htmlFor="inquiry-project" className="mb-1.5 block text-xs font-medium">Project type</label>
            <ProjectTypeSelect
              id="inquiry-project"
              emptyLabel="General enquiry"
              value={project}
              onChange={(event) => setProject(event.target.value)}
            />
          </div>
          <a href={emailHref} data-reveal-detail="" className={buttonVariants("outline", "group min-h-11 w-fit gap-2.5 whitespace-nowrap px-4 sm:px-4")}>
            Open email draft <ArrowIcon className="size-4 shrink-0 -rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
        </div>
      </div>
    </section>
  );
}
