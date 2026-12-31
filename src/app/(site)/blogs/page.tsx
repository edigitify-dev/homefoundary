import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ArrowIcon } from "@/components/ui/icons";
import { RevealText } from "@/components/ui/reveal-text";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { blogPosts } from "@/config/blog";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `The Foundryy Journal | ${siteConfig.name}`,
  description: "Articles on choosing a site, planning a home, and getting the details right.",
};

export default function BlogsPage() {
  const [featured, ...articles] = blogPosts;

  return (
    <>
      <ScrollReveal />
      <section id="top" aria-labelledby="blogs-heading" className="bg-ivory">
        <div className="site-shell pt-12 pb-14 sm:pt-16 lg:pt-20 lg:pb-20">
          <div className="hero-enter grid items-end gap-5 border-b border-line pb-7 md:grid-cols-[minmax(0,1fr)_minmax(0,0.34fr)] md:gap-8 lg:pb-9">
            <h1 id="blogs-heading" className="home-heading">
              The Foundryy <span className="text-espresso">Journal</span>
            </h1>
            <p className="max-w-xs text-sm leading-[1.75] text-ink-soft sm:text-base">
              On finding land, planning a home, and getting the details right.
            </p>
          </div>

          <article className="hero-enter mt-6 sm:mt-8 [--hero-delay:110ms]">
            <Link href={`/blogs/${featured.slug}`} aria-labelledby="featured-article" className="group grid bg-espresso text-ivory md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
              <div className="relative aspect-[5/3] overflow-hidden bg-surface md:aspect-auto">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  fetchPriority="high"
                  loading="eager"
                  sizes="(min-width: 1408px) 770px, (min-width: 768px) 55vw, 94vw"
                  className="hero-image object-cover object-[55%_center] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-9 md:min-h-96 lg:min-h-[27rem] lg:p-11 xl:p-14">
                <p className="section-label text-ivory/80">{featured.category}</p>
                <h2 id="featured-article" className="mt-4 text-[clamp(2.35rem,4.4vw,4.2rem)] leading-[0.99] tracking-tight text-balance">{featured.title}</h2>
                <p className="mt-4 max-w-sm text-sm leading-[1.75] text-ivory/85 sm:mt-5">{featured.intro}</p>
                <div aria-hidden="true" className="mt-6 flex items-center justify-between gap-4 border-t border-ivory/30 pt-4 text-sm font-medium sm:mt-8">
                  Read article
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ivory/50 transition-colors group-hover:bg-ivory group-hover:text-espresso">
                    <ArrowIcon className="size-4 -rotate-45" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        </div>
      </section>

      <section aria-labelledby="articles-heading" className="section-space border-t border-line bg-surface">
        <div className="site-shell">
          <h2 id="articles-heading" data-reveal="copy" className="section-title"><RevealText text="More from the journal" /></h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:mt-11 lg:gap-12">
            {articles.map(({ slug, title, intro, category, image }, index) => (
              <article key={slug} data-reveal="card" data-reveal-delay={index || undefined} className="flex">
                <Link href={`/blogs/${slug}`} aria-labelledby={`article-${slug}`} data-reveal-layer="" className="group flex w-full flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden bg-ivory">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1408px) 620px, (min-width: 768px) 46vw, 94vw"
                      className={image.contain
                        ? "object-contain p-4 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04] sm:p-8"
                        : "object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"}
                    />
                  </div>
                  <p className="section-label mt-5 text-ink-soft sm:mt-6">{category}</p>
                  <h3 id={`article-${slug}`} className="mt-2 text-[clamp(1.95rem,3.15vw,3.35rem)] leading-[1.02] tracking-tight">{title}</h3>
                  <p className="mt-3 max-w-md grow text-sm leading-[1.75] text-ink-soft">{intro}</p>
                  <div aria-hidden="true" className="mt-5 flex items-center justify-between border-t border-bronze/35 pt-3.5 text-sm font-medium text-espresso">
                    Read article <ArrowIcon className="size-4 -rotate-45 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
