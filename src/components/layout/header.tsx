"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/layout/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { consultationLink, mainNav, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHome) return;

    const hero = document.querySelector(".hero-stage");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting);
    }, { rootMargin: "-106px 0px 0px" });

    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header
      data-hero-visible={isHome && heroVisible}
      data-over-hero={isHome && heroVisible && !open}
      className={cn(
        "site-header sticky top-0 z-50 border-b border-line bg-ivory/95 backdrop-blur-md",
        isHome && "site-header-home px-2.5 sm:px-4",
      )}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="site-shell flex h-(--site-header-height) items-center justify-between gap-5">
        <Link href="/" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <BrandLogo className="w-44 sm:w-[12rem] lg:w-[13rem]" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {mainNav.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === pathname ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined}
              className="py-2 text-sm font-medium underline-offset-8 hover:underline aria-[current]:underline"
            >
              {title}
            </Link>
          ))}
        </nav>

        <Link href={consultationLink.href} aria-current={pathname === consultationLink.href ? "page" : undefined} className={buttonVariants("outline", "hidden min-h-10 border-current/45 px-4 text-xs text-current hover:border-current hover:bg-current/10 lg:inline-flex")}>
          {consultationLink.title}
          <ArrowIcon className="size-4 -rotate-45" />
        </Link>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((current) => !current)}
          className="relative grid size-11 shrink-0 place-content-center border border-current/35 lg:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
            <path d={open ? "m6 6 12 12M18 6 6 18" : "M3 9h18M3 15h18"} stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-line bg-ivory lg:hidden"
      >
        <div className="site-shell max-h-[calc(100svh-var(--site-header-height)-var(--site-header-inset)-1px)] overflow-y-auto py-4">
          {mainNav.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === pathname ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3.5 font-display text-2xl font-normal decoration-bronze underline-offset-8 aria-[current]:underline"
            >
              {title}
            </Link>
          ))}
          <Link href={consultationLink.href} aria-current={pathname === consultationLink.href ? "page" : undefined} onClick={() => setOpen(false)} className={buttonVariants("primary", "my-4")}>
            {consultationLink.title} <ArrowIcon className="size-4 -rotate-45" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
