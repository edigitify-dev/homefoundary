import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { blogPosts } from "@/config/blog";
import { siteConfig } from "@/config/site";

type ArticlePageProps = { params: Promise<{ slug: string }> };

function getArticle(slug: string) {
  const article = blogPosts.find((post) => post.slug === slug);
  if (!article) notFound();
  return article;
}

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getArticle((await params).slug);
  return {
    title: `${article.title} | ${siteConfig.name}`,
    description: article.intro,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle((await params).slug);
  const related = blogPosts.filter(({ slug }) => slug !== article.slug);
  const articleText = [
    article.intro,
    ...article.sections.flatMap(({ title, paragraphs }) => [title, ...paragraphs]),
    article.takeaway.title,
    ...article.takeaway.items,
  ].join(" ");
  const minutes = Math.ceil(articleText.split(/\s+/).length / 200);

  return (
    <article id="top" aria-labelledby="article-heading" className="bg-ivory">
      <div className="site-shell pt-6 sm:pt-9">
        <Link href="/blogs" className="group inline-flex min-h-11 items-center gap-2 border-b border-bronze text-sm font-medium">
          <ArrowIcon className="size-4 rotate-180 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1" /> Back to the journal
        </Link>

        <div className="mt-7 grid items-center gap-7 border-b border-line pb-8 sm:mt-9 sm:gap-9 sm:pb-10 lg:grid-cols-2 lg:gap-[6%]">
          <header className="hero-enter">
            <p className="section-label text-ink-soft">{article.category}</p>
            <h1 id="article-heading" className="mt-4 text-[clamp(2.65rem,5.4vw,5.6rem)] leading-[0.98] tracking-[-0.04em] text-balance">{article.title}</h1>
            <p className="mt-5 max-w-lg text-base leading-[1.75] text-ink-soft sm:text-lg">{article.intro}</p>
            <p className="mt-6 flex max-w-lg flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-4 text-sm text-ink-soft">
              <span className="font-medium text-espresso">By {siteConfig.name}</span>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </p>
          </header>

          <figure className="hero-enter min-w-0 [--hero-delay:100ms]">
            <div className="border border-bronze/45 p-1.5 sm:p-2">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface sm:aspect-[16/10] lg:aspect-[6/5]">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  fetchPriority="high"
                  loading="eager"
                  sizes="(min-width: 1408px) 600px, (min-width: 1024px) 43vw, 92vw"
                  className={article.image.contain ? "hero-image object-contain p-5 sm:p-10" : "hero-image object-cover"}
                />
              </div>
            </div>
            <figcaption className="mt-2 text-right text-xs leading-relaxed text-ink-soft">{article.image.caption}</figcaption>
          </figure>
        </div>

        <div className="mx-auto grid max-w-5xl gap-9 py-9 sm:gap-12 sm:py-12 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)] lg:gap-[8%] lg:py-16">
          <nav aria-labelledby="article-contents" className="self-start border-y border-line py-4 lg:sticky lg:top-28 lg:border-y-0 lg:border-l lg:border-bronze/45 lg:py-0 lg:pl-5">
            <p id="article-contents" className="section-label text-espresso">In this article</p>
            <ul className="mt-1.5 divide-y divide-line/75 text-sm leading-relaxed text-ink-soft lg:divide-y-0">
              {article.sections.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center py-1.5 underline-offset-4 hover:text-espresso hover:underline">{title}</a></li>
              ))}
              <li><a href="#takeaways" className="inline-flex min-h-11 items-center py-1.5 underline-offset-4 hover:text-espresso hover:underline">{article.takeaway.title}</a></li>
            </ul>
          </nav>

          <div className="min-w-0 space-y-9 sm:space-y-11">
            {article.sections.map(({ id, title, paragraphs }) => (
              <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-3">
                <h2 id={`${id}-heading`} className="text-3xl leading-tight tracking-tight text-espresso sm:text-4xl">{title}</h2>
                <div className="mt-3 space-y-4 text-base leading-[1.85] text-ink-soft sm:mt-4">
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}

            <aside id="takeaways" aria-labelledby="article-takeaway-heading" className="scroll-mt-3 border-l-2 border-bronze bg-surface/70 px-5 py-6 sm:px-8 sm:py-8">
              <h2 id="article-takeaway-heading" className="text-3xl leading-tight tracking-tight text-espresso sm:text-4xl">{article.takeaway.title}</h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-[1.75] text-ink-soft marker:text-bronze sm:text-base">
                {article.takeaway.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </aside>
          </div>
        </div>
      </div>

      <section aria-labelledby="related-articles-heading" className="border-t border-line bg-surface">
        <div className="site-shell py-9 sm:py-12">
          <h2 id="related-articles-heading" className="text-3xl leading-tight tracking-tight text-espresso sm:text-4xl">Continue reading</h2>
          <ul className="mt-5 grid gap-3 sm:mt-6 md:grid-cols-2 md:gap-5">
            {related.map(({ slug, category, title, image }) => (
              <li key={slug} className="min-w-0">
                <Link href={`/blogs/${slug}`} className="group grid h-full grid-cols-[4.75rem_minmax(0,1fr)_auto] items-center gap-3 border border-line bg-ivory p-2.5 transition-colors hover:border-bronze sm:grid-cols-[7.25rem_minmax(0,1fr)_auto] sm:gap-4 sm:p-3">
                  <div className="relative aspect-[5/4] overflow-hidden bg-surface">
                    <Image src={image.src} alt="" fill sizes="(min-width: 640px) 116px, 76px" className={image.contain ? "object-contain p-1.5" : "object-cover"} />
                  </div>
                  <div>
                    <p className="section-label text-ink-soft">{category}</p>
                    <h3 className="mt-1 text-xl leading-tight text-espresso sm:text-2xl">{title}</h3>
                  </div>
                  <ArrowIcon className="size-4 -rotate-45 text-espresso motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-line bg-ivory">
        <div className="site-shell flex flex-wrap items-center justify-between gap-5 py-8 sm:py-11">
          <h2 className="text-3xl leading-tight tracking-tight text-espresso sm:text-4xl">Planning a project?</h2>
          <Link href="/consultation" className={buttonVariants("primary")}>
            Book a consultation <ArrowIcon className="size-4 -rotate-45" />
          </Link>
        </div>
      </div>
    </article>
  );
}
