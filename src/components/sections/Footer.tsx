import Image from "next/image";
import Link from "next/link";

import { BrandLogo } from "@/components/layout/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { consultationLink, mainNav, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer id="site-footer" className="relative isolate border-t border-[#a88360]/60 bg-[#291e18] text-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full overflow-hidden sm:w-4/5 lg:w-[58%]">
        <Image
          src="/illustrations/about-craft-detail.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 58vw, (min-width: 640px) 80vw, 100vw"
          className="object-cover object-[center_44%] opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#291e18] via-[#291e18]/75 to-[#291e18]/45" />
      </div>

      <div className="site-shell">
        <div className="grid gap-x-10 gap-y-5 py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:py-12 lg:py-16">
          <div>
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <BrandLogo className="w-[clamp(14rem,24vw,22rem)] max-w-full" />
            </Link>
            <p className="mt-5 max-w-64 text-sm leading-relaxed text-ivory/80">Real estate and construction in {siteConfig.location}.</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 sm:flex-col sm:items-start lg:flex-row lg:items-center">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium leading-snug text-ivory/85 sm:gap-x-6">
                {mainNav.map(({ title, href }) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-11 items-center decoration-[#c3a183] underline-offset-4 hover:text-ivory hover:underline">
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              href={consultationLink.href}
              className={buttonVariants("outline", "group min-h-11 w-fit gap-4 border-[#c3a183]/65 px-4 text-ivory hover:border-[#c3a183] hover:bg-ivory hover:text-espresso sm:px-5")}
            >
              {consultationLink.title}
              <ArrowIcon className="size-4 -rotate-45 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#c3a183]/35 py-5 sm:py-6">
          <p className="text-xs leading-relaxed text-ivory/75">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2.5 text-[#e2c6aa]">
            <span className="grid size-11 place-items-center rounded-full border border-[#c3a183]/45" role="img" aria-label="LinkedIn">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[1.125rem]">
                <path d="M5 9.5V19m5.5-9.5V19m0-5.5a3.75 3.75 0 0 1 7.5 0V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="5" cy="5.6" r="1.25" fill="currentColor" />
              </svg>
            </span>
            <span className="grid size-11 place-items-center rounded-full border border-[#c3a183]/45" role="img" aria-label="Instagram">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[1.125rem]">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="17.4" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
