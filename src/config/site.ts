import type { NavItem, SocialLink } from "@/types";

export const siteConfig = {
  name: "The Address",
  shortName: "The Address",
  tagline: "Homes That Define Legacy",
  description:
    "The Address is a boutique real estate house curating landmark residences, private estates, and legacy developments for a discerning few.",
  url: "https://example.com",
  email: "hello@theaddress.example",
  phone: "+91 11 4966 0100",
  phoneHref: "tel:+911149660100",
  location: "24 Golf Links, New Delhi 110003",
} as const;

export type SiteConfig = typeof siteConfig;

export const mainNav: NavItem[] = [
  { title: "Properties", href: "#properties" },
  { title: "Projects", href: "#projects" },
  { title: "Services", href: "#services" },
  { title: "About", href: "#about" },
  { title: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
];

