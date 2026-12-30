"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { ArrowIcon } from "@/components/ui/icons";
import type { ProjectImage } from "@/config/projects";

import styles from "./projects.module.css";

export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const selected = images[active];
  const caption = selected.caption ?? selected.alt;

  function move(direction: number) {
    setActive((current) => (current + direction + images.length) % images.length);
  }

  return (
    <section id="project-gallery" aria-labelledby="gallery-heading" className={styles.gallery}>
      <div className="site-shell">
        <div className={styles.galleryHeader}>
          <h2 id="gallery-heading" className={styles.sectionTitle}>Project gallery</h2>
          <p role="status" className={styles.galleryCount}>
            <span className="sr-only">{caption}, image </span>
            {String(active + 1).padStart(2, "0")} <span aria-hidden="true">/</span><span className="sr-only">of</span> {String(images.length).padStart(2, "0")}
          </p>
        </div>
        <div className={styles.galleryLayout}>
          <div id="project-gallery-preview" className={styles.galleryImage} data-contain={selected.contain}>
            <Image
              src={selected.src}
              alt={selected.alt}
              fill
              sizes="(min-width: 1408px) 920px, (min-width: 768px) 64vw, 91vw"
              style={{ objectPosition: selected.position }}
            />
            <button
              type="button"
              className={styles.galleryExpand}
              aria-label={`View ${caption} full screen`}
              aria-haspopup="dialog"
              onClick={() => {
                dialog.current?.showModal();
                setViewerOpen(true);
              }}
            >
              Full screen
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4">
                <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className={styles.galleryThumbnails} role="group" aria-label="Select a gallery image">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                aria-pressed={index === active}
                aria-controls="project-gallery-preview"
                className={styles.galleryThumbnail}
                onClick={() => setActive(index)}
              >
                <span className={styles.galleryThumbnailImage} data-contain={image.contain}>
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 96px, (min-width: 480px) 86px, 42vw"
                    style={{ objectPosition: image.position }}
                  />
                </span>
                <span>{image.caption ?? image.alt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Project image viewer"
        className={styles.lightbox}
        onClose={() => setViewerOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className={styles.lightboxHeader}>
          <button type="button" className={styles.circle} aria-label="Close image viewer" autoFocus onClick={() => dialog.current?.close()}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className={styles.lightboxImage}>
          {viewerOpen && <Image src={selected.src} alt={selected.alt} fill sizes="(min-width: 1200px) 1080px, 94vw" loading="eager" />}
        </div>
        <div className={styles.lightboxFooter}>
          <button type="button" className={styles.circle} aria-label="Previous image" onClick={() => move(-1)}>
            <ArrowIcon className="size-5 rotate-180" />
          </button>
          <p role="status">{caption} <span>({active + 1}/{images.length})</span></p>
          <button type="button" className={styles.circle} aria-label="Next image" onClick={() => move(1)}>
            <ArrowIcon className="size-5" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
