export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: "compass" | "key" | "shield" | "handshake";
}

export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface LegacyPartner {
  id: string;
  name: string;
  category: string;
  description: string;
  stat: string;
  statLabel: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  points: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}
