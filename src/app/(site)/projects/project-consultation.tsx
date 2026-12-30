import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";

import styles from "./projects.module.css";

export function ProjectConsultation() {
  return (
    <section aria-labelledby="project-consultation-heading" className={styles.consultation}>
      <div className={`site-shell ${styles.consultationInner}`}>
        <div>
          <h2 id="project-consultation-heading" className={styles.sectionTitle}>Planning a home of your own?</h2>
          <p>Tell us about your plot and what you’d like to build.</p>
        </div>
        <Link href="/consultation" className={buttonVariants("secondary")}>
          Book a consultation <ArrowIcon className="size-4 -rotate-45" />
        </Link>
      </div>
    </section>
  );
}
