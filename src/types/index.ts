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

export interface Property {
  id: string;
  name: string;
  location: string;
  price: string;
  type: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  stat: string;
  statLabel: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  index: string;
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
  image: string;
  background: string;
  rating: number;
}
