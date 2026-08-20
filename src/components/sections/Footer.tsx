"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";

import { mainNav, siteConfig, socialLinks } from "@/config/site";
import { smoothScrollTo } from "@/lib/utils";

const columns = [
  {
    title: "Explore",
    links: mainNav,
  },
  {
    title: "Company",
    links: [
      { title: "About Us", href: "#about" },
      { title: "Our Projects", href: "#projects" },
      { title: "Careers", href: "#contact" },
      { title: "Press", href: "#contact" },
    ],
  },
];

const socialIcons: Record<string, (props: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  Instagram: (props) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" strokeWidth="1.3" />
      <circle cx="12" cy="12" r="4" strokeWidth="1.3" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  LinkedIn: (props) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" strokeWidth="1.3" />
      <path d="M8 10.5V16.5" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
      <path
        d="M11.3 16.5V13.2C11.3 11.9 12 10.9 13.3 10.9C14.5 10.9 15 11.8 15 13.2V16.5"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  X: (props) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M5 5L19 19M19 5L5 19" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
};

function PinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <path
        d="M10 17.5C10 17.5 15.5 12.9 15.5 8.5C15.5 5.46 13.04 3 10 3C6.96 3 4.5 5.46 4.5 8.5C4.5 12.9 10 17.5 10 17.5Z"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8.5" r="2" strokeWidth="1.2" />
    </svg>
  );
}

function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" strokeWidth="1.2" />
      <path d="M3.5 5.5L10 11L16.5 5.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <path
        d="M5 3.5H7.5L8.7 6.8L6.9 8.1C7.6 9.8 8.9 11.1 10.6 11.8L11.9 10L15.2 11.2V13.7C15.2 15.1 14 16.2 12.6 15.9C6.9 14.7 4 11.8 3.5 6.1C3.35 4.7 3.6 3.5 5 3.5Z"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-ink pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(143,184,232,0.25) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 -right-1/4 hidden h-[42rem] w-[42rem] rounded-full border border-sky-300/10 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/3 -right-1/4 hidden h-[30rem] w-[30rem] rounded-full border border-sky-300/10 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={264}
            height={160}
            className="h-32 w-auto object-contain brightness-0 invert sm:h-40 lg:h-48"
          />
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-cream/10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              {siteConfig.description}
            </p>
            <div className="mt-7 flex gap-3">
              {socialLinks.map((social) => {
                const SocialIcon = socialIcons[social.label];
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors duration-300 hover:border-sky-300 hover:text-sky-200"
                  >
                    {SocialIcon && <SocialIcon className="h-4 w-4" stroke="currentColor" />}
                  </Link>
                );
              })}
            </div>
          </motion.div>

          {columns.map((column, i) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-cream/40">
                {column.title}
              </p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/70 transition-colors hover:text-sky-200"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-cream/40">Contact</p>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex items-start gap-2.5">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" stroke="currentColor" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-sky-300" stroke="currentColor" />
                <Link href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-sky-200">
                  {siteConfig.email}
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-sky-300" stroke="currentColor" />
                <Link href={siteConfig.phoneHref} className="transition-colors hover:text-sky-200">
                  {siteConfig.phone}
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-cream/10 py-8 text-xs text-cream/40 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link href="#" className="transition-colors hover:text-cream/70">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-cream/70">
              Terms of Service
            </Link>
            <button
              type="button"
              onClick={() => smoothScrollTo(0)}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors duration-300 hover:border-sky-300 hover:text-sky-200"
            >
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none">
                <path
                  d="M10 15V5M10 5L5 10M10 5L15 10"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
