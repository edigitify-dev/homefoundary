import type { NavItem, SocialLink } from "@/types";

export const siteConfig = {
  name: "The Address",
  shortName: "The Address",
  tagline: "Your One-Stop Real Estate & Construction Partner",
  description:
    "The Address is a trusted real estate and construction company with over two decades of industry experience, offering collaborations, plot purchase, turnkey projects, and project management consultancy across South Delhi's dynamic property market.",
  url: "https://example.com",
  email: "hello@theaddress.example",
  phone: "+91 11 4966 0100",
  phoneHref: "tel:+911149660100",
  location: "South Delhi, India",
} as const;

export type SiteConfig = typeof siteConfig;

export const mainNav: NavItem[] = [
  { title: "About", href: "#about" },
  { title: "Solutions", href: "#solutions" },
  { title: "Legacy", href: "#legacy" },
  { title: "Services", href: "#services" },
  { title: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
];

