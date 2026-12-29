import { siteConfig } from "@/config/site";
import type {
  FeatureItem,
  LegacyPartner,
  ServiceItem,
  SolutionItem,
  StatItem,
  Testimonial,
} from "@/types";

export const stats: StatItem[] = [
  { value: 20, suffix: "+", label: "Years of industry expertise" },
  { value: 10, suffix: "+", label: "Years of purchase, finance & construction experience at Salcon" },
  { value: 4, suffix: "", label: "Core service verticals" },
  { value: 5, suffix: "", label: "Integrated services under one roof" },
];

export const features: FeatureItem[] = [
  {
    title: "20+ Years of Expertise",
    description:
      "Two decades of industry expertise in real estate and construction, shaped by experience across Salcon, Earthz Urban Spaces, and Indus Homes.",
    icon: "compass",
  },
  {
    title: "Deep Local Market Knowledge",
    description:
      "An intimate understanding of the South Delhi market and its evolving trends, built over two decades on the ground.",
    icon: "key",
  },
  {
    title: "One-Stop Solution",
    description:
      "Legal, accounting, construction, project approvals, and real estate advisory — every discipline handled under one roof.",
    icon: "shield",
  },
  {
    title: "Client-Centric Approach",
    description:
      "A transparent, quality-focused approach to every collaboration, acquisition, and project — built for long-term relationships.",
    icon: "handshake",
  },
];

export const integratedServices: SolutionItem[] = [
  {
    id: "legal",
    title: "Legal Assistance",
    description:
      "End-to-end legal support for property transactions, documentation, and regulatory compliance.",
    image: "/property/property-1.jpeg",
  },
  {
    id: "accounting",
    title: "Accounting & Financial Advisory",
    description:
      "Transparent, efficient financial management for every project, from budgeting through to closing.",
    image: "/property/property-2.jpeg",
  },
  {
    id: "construction-planning",
    title: "Construction Planning & Execution",
    description:
      "Quality, safety, and timely delivery built into every stage of construction, from foundation to finish.",
    image: "/property/property-3.jpeg",
  },
  {
    id: "approvals",
    title: "Project Approvals & Coordination",
    description:
      "Hands-on coordination with authorities and stakeholders to keep every approval moving on schedule.",
    image: "/property/property-4.jpeg",
  },
  {
    id: "advisory",
    title: "Real Estate Advisory",
    description:
      "Strategic guidance for investments, collaborations, and property development opportunities.",
    image: "/property/property-5.jpeg",
  },
];

export const legacyPartners: LegacyPartner[] = [
  {
    id: "salcon",
    name: "Salcon",
    category: "A Venture of Saluja Construction",
    description:
      "Ten years of experience in purchase, finance, and construction activities, providing valuable insight into the South Delhi real estate and construction sector.",
    stat: "10+",
    statLabel: "Years of experience",
  },
  {
    id: "earthz-urban-spaces",
    name: "Earthz Urban Spaces",
    category: "Real Estate Development",
    description:
      "Leadership experience in overseeing real estate development and strategic business growth.",
    stat: "Leadership",
    statLabel: "Development & growth",
  },
  {
    id: "indus-homes",
    name: "Indus Homes",
    category: "Residential Development",
    description:
      "Expertise in managing residential development projects and driving operational excellence.",
    stat: "Excellence",
    statLabel: "Operational focus",
  },
];

export const services: ServiceItem[] = [
  {
    id: "collaborations",
    title: "Collaborations",
    description:
      "End-to-end support for property collaborations and joint ventures — helping landowners and developers come together to unlock value.",
    points: ["Landowner representation", "Developer partnerships", "End-to-end JV support"],
    image: "/property/property-3.jpeg",
  },
  {
    id: "outright-plot-purchase",
    title: "Outright Plot Purchase",
    description:
      "Expert guidance in identifying and acquiring premium residential and commercial plots across South Delhi.",
    points: ["Curated plot sourcing", "Residential & commercial", "Due diligence support"],
    image: "/property/property-4.jpeg",
  },
  {
    id: "turnkey-projects",
    title: "Turnkey Projects",
    description:
      "Complete project execution from planning and design to construction and handover — one team, start to finish.",
    points: ["Planning & design", "Construction execution", "Seamless handover"],
    image: "/2.jpeg",
  },
  {
    id: "pmc",
    title: "Project Management Consultancy (PMC)",
    description:
      "Professional management of construction projects to ensure quality, cost efficiency, and timely delivery.",
    points: ["Quality assurance", "Cost efficiency", "On-time delivery"],
    image: "/property/property-5.jpeg",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "collaboration-partner",
    name: "Collaboration Partner",
    role: "South Delhi Landowner",
    quote:
      "Their guidance made our collaboration seamless from the first meeting to final handover.",
  },
  {
    id: "plot-purchase-client",
    name: "Plot Purchase Client",
    role: "South Delhi",
    quote:
      `We wanted a trusted partner for our plot purchase — ${siteConfig.name} delivered complete clarity at every step.`,
  },
  {
    id: "turnkey-project-client",
    name: "Turnkey Project Client",
    role: "South Delhi",
    quote:
      "From design to handover, our project was managed with real precision and care.",
  },
  {
    id: "pmc-client",
    name: "PMC Client",
    role: "South Delhi",
    quote:
      "Having legal, accounting, and construction under one roof saved us months of coordination.",
  },
  {
    id: "long-term-client",
    name: "Long-Term Client",
    role: "South Delhi",
    quote:
      "Two decades of experience shows in every decision they make on our behalf.",
  },
  {
    id: "advisory-client",
    name: "Advisory Client",
    role: "South Delhi",
    quote:
      "Transparent, professional, and genuinely invested in getting it right.",
  },
];
