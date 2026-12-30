import Link from "next/link";

import { BrandLogo } from "@/components/layout/brand-logo";
import { ArrowIcon } from "@/components/ui/icons";
import { footerNav, siteConfig, socialLinks } from "@/config/site";

const footerLink = "underline-offset-4 hover:text-ivory hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-ivory/20 bg-espresso text-ivory">
      <div className="site-shell">
        <div data-reveal="copy" className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-12 lg:py-12">
          <div data-reveal-detail="">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <BrandLogo className="w-52 max-w-full sm:w-56" />
            </Link>
            <p className="mt-4 max-w-64 text-sm leading-relaxed text-ivory/80">Real estate and construction in {siteConfig.location}.</p>
          </div>

          <nav data-reveal-detail="" aria-label="Footer navigation">
            <p className="text-xs font-medium tracking-widest uppercase text-ivory/80">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ivory/80">
              {footerNav.map(({ title, href }) => (
                <li key={href}><Link href={href} className={footerLink}>{title}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-ivory/80">Get in touch</p>
            <address className="mt-4 space-y-2.5 text-sm text-ivory/80 not-italic">
              <a href={`mailto:${siteConfig.email}`} className={`block break-all ${footerLink}`}>{siteConfig.email}</a>
              <a href={siteConfig.phoneHref} className={`block ${footerLink}`}>{siteConfig.phone}</a>
            </address>
            <ul aria-label="Social links" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-ivory/80">
              {socialLinks.map(({ label, href }) => (
                <li key={label}><a href={href} className={footerLink}>{label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ivory/20 py-5 text-xs text-ivory/80">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <a href="#top" className={`inline-flex min-h-9 items-center gap-2 ${footerLink}`}>
            Back to top <ArrowIcon className="size-4 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
