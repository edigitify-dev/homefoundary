import type { NavItem, SocialLink } from "@/types";

const name = "Home Foundryy";

export const siteConfig = {
  name,
  tagline: "Art of Crafting Homes",
  description: `${name} is a trusted real estate and construction company with over two decades of industry experience, offering collaborations, plot purchase, turnkey projects, and project management consultancy across South Delhi's dynamic property market.`,
  url: "https://example.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@homefoundryy.example",
  phone: "+91 11 4966 0100",
  phoneHref: "tel:+911149660100",
  location: "South Delhi, India",
} as const;

export type SiteConfig = typeof siteConfig;

export const mainNav: NavItem[] = [
  { title: "About Us", href: "/about" },
  { title: "Projects", href: "/projects" },
  { title: "Blogs", href: "/blogs" },
];

export const footerNav: NavItem[] = [
  { title: "About", href: "/about" },
  { title: "Services", href: "/#services" },
  { title: "Solutions", href: "/#solutions" },
  { title: "Legacy", href: "/#legacy" },
  { title: "Contact", href: "/#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
];

