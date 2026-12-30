import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowIcon } from "@/components/ui/icons";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

import { ProjectConsultation } from "../project-consultation";
import { ProjectGallery } from "../project-gallery";
import styles from "../projects.module.css";

type ProjectPageProps = { params: Promise<{ slug: string }> };

function getProject(slug: string) {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { name, summary } = getProject((await params).slug);
  return {
    title: `${name} | ${siteConfig.name}`,
    description: summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article id="top" aria-labelledby="project-heading">
      <header className={`site-shell ${styles.detailHeader}`}>
        <Link href="/projects" className={styles.textLink}>
          <ArrowIcon className="size-4 rotate-180" /> All projects
        </Link>

        <div className={styles.detailHero}>
          <div className={styles.detailIntro}>
            <p className={styles.eyebrow}>Project concept</p>
            <h1 id="project-heading">{project.name}</h1>
            <p className={styles.detailSummary}>{project.summary}</p>
            <a href="#project-gallery" className={styles.textLink}>
              View gallery <ArrowIcon className="size-4 rotate-90" />
            </a>
          </div>
          <figure className={styles.detailFigure}>
            <div className={styles.detailImage} data-contain={project.cover.contain}>
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1408px) 825px, (min-width: 768px) 59vw, 91vw"
                style={{ objectPosition: project.cover.position }}
                className="hero-image"
              />
            </div>
            <figcaption>{project.cover.caption}</figcaption>
          </figure>
        </div>

        <dl className={styles.projectFacts}>
          <div>
            <dt>Project type</dt>
            <dd>{project.type}</dd>
          </div>
          <div>
            <dt>Setting</dt>
            <dd>{project.setting}</dd>
          </div>
          <div>
            <dt>Design focus</dt>
            <dd>{project.focus}</dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="concept-heading" className={`site-shell ${styles.concept}`}>
        <div>
          <p className={styles.eyebrow}>The design</p>
          <h2 id="concept-heading" className={styles.sectionTitle}>{project.conceptHeading}</h2>
        </div>
        <div className={styles.conceptCopy}>
          {project.concept.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <ProjectGallery images={project.gallery} />

      <nav aria-label="Project navigation" className={`site-shell ${styles.nextSection}`}>
        <Link href={`/projects/${nextProject.slug}`} className={styles.nextProject}>
          <div className={styles.nextImage} data-contain={nextProject.cover.contain}>
            <Image
              src={nextProject.cover.src}
              alt=""
              fill
              sizes="(min-width: 640px) 180px, 85px"
              style={{ objectPosition: nextProject.cover.position }}
            />
          </div>
          <div>
            <p className="section-label text-ink-soft">Next project</p>
            <p className={styles.nextTitle}>{nextProject.name}</p>
          </div>
          <span className={styles.circle}><ArrowIcon className="size-5 -rotate-45" /></span>
        </Link>
      </nav>

      <ProjectConsultation />
    </article>
  );
}
