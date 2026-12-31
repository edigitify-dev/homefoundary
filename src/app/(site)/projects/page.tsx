import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArrowIcon } from "@/components/ui/icons";
import { featuredProject } from "@/config/projects";
import { siteConfig } from "@/config/site";

import { ProjectConsultation } from "./project-consultation";
import { ProjectIndex } from "./project-index";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.name}`,
  description: "Explore Home Foundryy’s residential concepts and architectural studies, inspired by South Delhi.",
};

export default function ProjectsPage() {
  return (
    <div id="top">
      <section aria-labelledby="projects-heading" className="site-shell">
        <div className={styles.intro}>
          <div className="hero-enter">
            <p className={styles.eyebrow}>The project collection</p>
            <h1 id="projects-heading" className={styles.introTitle}>
              Homes with a <span>sense of place.</span>
            </h1>
          </div>
          <div className={styles.introAside}>
            <p>Residential concepts and architectural studies inspired by the streets, gardens and material traditions of South Delhi.</p>
            <a href="#collection" className={styles.textLink}>
              Browse the collection <ArrowIcon className="size-4 rotate-90" />
            </a>
          </div>
        </div>

        <Link
          href={`/projects/${featuredProject.slug}`}
          className={styles.feature}
          aria-label={`Explore ${featuredProject.name}`}
        >
          <Image
            src={featuredProject.cover.src}
            alt={featuredProject.cover.alt}
            fill
            sizes="(min-width: 1408px) 1280px, 91vw"
            loading="eager"
            fetchPriority="high"
            style={{ objectPosition: featuredProject.cover.position }}
            className={styles.featureImage}
          />
          <div className={styles.featureContent}>
            <div>
              <p className={styles.featureLabel}>Featured concept <span aria-hidden="true">/</span> {featuredProject.setting}</p>
              <h2>{featuredProject.name}</h2>
              <p className={styles.featureSummary}>{featuredProject.summary}</p>
            </div>
            <span className={styles.featureAction}>
              <span>View project</span>
              <span className={styles.circle}><ArrowIcon className="size-5 -rotate-45" /></span>
            </span>
          </div>
        </Link>
      </section>

      <ProjectIndex />
      <ProjectConsultation />
    </div>
  );
}
