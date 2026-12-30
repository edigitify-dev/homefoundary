import Link from "next/link";

import { ArrowIcon } from "@/components/ui/icons";
import { consultationLink } from "@/config/site";

import styles from "./projects.module.css";

export function ProjectConsultation() {
  return (
    <section aria-labelledby="project-consultation-heading" className={styles.consultation}>
      <div className={`site-shell ${styles.consultationInner}`}>
        <h2 id="project-consultation-heading">Planning a home?</h2>
        <Link href={consultationLink.href} className={styles.textLink}>
          {consultationLink.title} <ArrowIcon className="size-4 -rotate-45" />
        </Link>
      </div>
    </section>
  );
}
