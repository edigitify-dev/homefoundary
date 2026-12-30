"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { ArrowIcon } from "@/components/ui/icons";
import { collectionProjects, type ProjectCategory } from "@/config/projects";

import styles from "./projects.module.css";

const filters = ["All", "Residences", "Design studies"] as const satisfies readonly ("All" | ProjectCategory)[];
type Filter = (typeof filters)[number];

export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const visibleProjects = filter === "All"
    ? collectionProjects
    : collectionProjects.filter(({ category }) => category === filter);

  return (
    <section id="collection" aria-labelledby="collection-heading" className={`site-shell ${styles.collection}`}>
      <div className={styles.collectionHeader}>
        <h2 id="collection-heading" className={styles.sectionTitle}>Explore more projects</h2>
        <div role="group" aria-label="Filter projects" className={styles.filters}>
          {filters.map((option) => (
            <button
              type="button"
              key={option}
              onClick={() => setFilter(option)}
              aria-pressed={option === filter}
              aria-controls="project-results"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
      <ul id="project-results" className={styles.projectGrid}>
        {visibleProjects.map(({ slug, name, type, summary, cover }) => (
          <li key={slug}>
            <Link href={`/projects/${slug}`} className={styles.card} aria-labelledby={`title-${slug}`}>
              <div className={styles.cardImage} data-contain={cover.contain}>
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  fill
                  sizes="(min-width: 1408px) 410px, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 91vw"
                  style={{ objectPosition: cover.position }}
                />
              </div>
              <div className={styles.cardText}>
                <div>
                  <p className="section-label text-ink-soft">{type}</p>
                  <h3 id={`title-${slug}`}>{name}</h3>
                  <p className={styles.cardSummary}>{summary}</p>
                </div>
                <span className={styles.circle}><ArrowIcon className="size-4 -rotate-45" /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
