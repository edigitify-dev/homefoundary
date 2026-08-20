"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { mainNav, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 64);
  });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-sky-900/95 backdrop-blur-md shadow-sm border-b border-transparent"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="relative z-10 flex items-center gap-2">
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={132}
            height={80}
            priority
            className={cn(
              "h-12 w-auto object-contain sm:h-14 transition-all duration-300",
              !scrolled && "brightness-0 invert"
            )}
          />
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide transition-colors text-cream/90 hover:text-white"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className={cn(
            "hidden lg:inline-flex",
            buttonVariants(scrolled ? "primary" : "secondary", "h-11 px-6 text-xs"),
          )}
        >
          Book a Consultation
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            className="h-px w-6 bg-cream"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="h-px w-6 bg-cream"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            className="h-px w-6 bg-cream"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="overflow-hidden bg-cream lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 pb-8 pt-2">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink/10 py-4 text-lg font-medium text-ink"
                >
                  {item.title}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className={cn("mt-6 w-full", buttonVariants("primary"))}
              >
                Book a Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
