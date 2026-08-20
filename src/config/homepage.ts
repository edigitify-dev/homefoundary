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
    tag: "Legal",
    title: "Legal Assistance",
    description:
      "End-to-end legal support for property transactions, documentation, and regulatory compliance.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "accounting",
    tag: "Finance",
    title: "Accounting & Financial Advisory",
    description:
      "Transparent, efficient financial management for every project, from budgeting through to closing.",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "construction-planning",
    tag: "Construction",
    title: "Construction Planning & Execution",
    description:
      "Quality, safety, and timely delivery built into every stage of construction, from foundation to finish.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "approvals",
    tag: "Approvals",
    title: "Project Approvals & Coordination",
    description:
      "Hands-on coordination with authorities and stakeholders to keep every approval moving on schedule.",
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "advisory",
    tag: "Advisory",
    title: "Real Estate Advisory",
    description:
      "Strategic guidance for investments, collaborations, and property development opportunities.",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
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
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "earthz-urban-spaces",
    name: "Earthz Urban Spaces",
    category: "Real Estate Development",
    description:
      "Leadership experience in overseeing real estate development and strategic business growth.",
    stat: "Leadership",
    statLabel: "Development & growth",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "indus-homes",
    name: "Indus Homes",
    category: "Residential Development",
    description:
      "Expertise in managing residential development projects and driving operational excellence.",
    stat: "Excellence",
    statLabel: "Operational focus",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1800&q=80",
  },
];

export const services: ServiceItem[] = [
  {
    id: "collaborations",
    index: "01",
    title: "Collaborations",
    description:
      "End-to-end support for property collaborations and joint ventures — helping landowners and developers come together to unlock value.",
    points: ["Landowner representation", "Developer partnerships", "End-to-end JV support"],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "outright-plot-purchase",
    index: "02",
    title: "Outright Plot Purchase",
    description:
      "Expert guidance in identifying and acquiring premium residential and commercial plots across South Delhi.",
    points: ["Curated plot sourcing", "Residential & commercial", "Due diligence support"],
    image:
      "https://images.unsplash.com/photo-1613553497126-a44624272024?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "turnkey-projects",
    index: "03",
    title: "Turnkey Projects",
    description:
      "Complete project execution from planning and design to construction and handover — one team, start to finish.",
    points: ["Planning & design", "Construction execution", "Seamless handover"],
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "pmc",
    index: "04",
    title: "Project Management Consultancy (PMC)",
    description:
      "Professional management of construction projects to ensure quality, cost efficiency, and timely delivery.",
    points: ["Quality assurance", "Cost efficiency", "On-time delivery"],
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "collaboration-partner",
    name: "Collaboration Partner",
    role: "South Delhi Landowner",
    quote:
      "Their guidance made our collaboration seamless from the first meeting to final handover.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    background:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
    rating: 5,
  },
  {
    id: "plot-purchase-client",
    name: "Plot Purchase Client",
    role: "South Delhi",
    quote:
      "We wanted a trusted partner for our plot purchase — The Address delivered complete clarity at every step.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    background:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1800&q=80",
    rating: 5,
  },
  {
    id: "turnkey-project-client",
    name: "Turnkey Project Client",
    role: "South Delhi",
    quote:
      "From design to handover, our project was managed with real precision and care.",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80",
    background:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
    rating: 5,
  },
  {
    id: "pmc-client",
    name: "PMC Client",
    role: "South Delhi",
    quote:
      "Having legal, accounting, and construction under one roof saved us months of coordination.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    background:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1800&q=80",
    rating: 5,
  },
  {
    id: "long-term-client",
    name: "Long-Term Client",
    role: "South Delhi",
    quote:
      "Two decades of experience shows in every decision they make on our behalf.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80",
    background:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80",
    rating: 5,
  },
  {
    id: "advisory-client",
    name: "Advisory Client",
    role: "South Delhi",
    quote:
      "Transparent, professional, and genuinely invested in getting it right.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    background:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1800&q=80",
    rating: 5,
  },
];
