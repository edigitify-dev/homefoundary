"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { BrandLogo } from "@/components/layout/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { mainNav, siteConfig } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-ivory/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="site-shell flex h-[4.5rem] items-center justify-between gap-5 lg:h-20">
        <Link href="/" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <BrandLogo className="w-44 sm:w-[12rem] lg:w-[13rem]" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {mainNav.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === pathname ? "page" : undefined}
              className="py-2 text-sm font-medium text-ink-soft decoration-bronze underline-offset-8 hover:text-ink hover:underline aria-[current=page]:text-ink aria-[current=page]:underline"
            >
              {title}
            </Link>
          ))}
        </nav>

        <Link href="/#contact" className={buttonVariants("outline", "hidden min-h-10 px-4 text-xs lg:inline-flex")}>
          Book a consultation
          <ArrowIcon className="size-4 -rotate-45" />
        </Link>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((current) => !current)}
          className="relative grid size-11 shrink-0 place-content-center border border-line lg:hidden"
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
        <div className="site-shell max-h-[calc(100svh-4.5rem)] overflow-y-auto py-4">
          {mainNav.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === pathname ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3.5 font-display text-2xl font-bold decoration-bronze underline-offset-8 aria-[current=page]:underline"
            >
              {title}
            </Link>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)} className={buttonVariants("primary", "my-4")}>
            Book a consultation <ArrowIcon className="size-4 -rotate-45" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
