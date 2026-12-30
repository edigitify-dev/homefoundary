import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.name}`,
  robots: { index: false },
};

export default function ProjectsPage() {
  return (
    <section id="top" aria-labelledby="projects-heading" className="section-space bg-ivory">
      <div className="site-shell">
        <h1 id="projects-heading" className="home-heading">Projects</h1>
        <p className="mt-6 max-w-md border-t border-line pt-5 text-sm leading-relaxed text-ink-soft sm:text-base">
          Project profiles are coming soon.
        </p>
      </div>
    </section>
  );
}
