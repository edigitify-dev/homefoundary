import type {
  FeatureItem,
  Project,
  Property,
  ServiceItem,
  StatItem,
  Testimonial,
} from "@/types";

export const stats: StatItem[] = [
  { value: 18, suffix: "+", label: "Years curating landmark homes" },
  { value: 640, suffix: "+", label: "Legacy properties placed" },
  { value: 2.4, prefix: "₹", suffix: "B+", label: "In closed transactions" },
  { value: 98, suffix: "%", label: "Client retention rate" },
];

export const features: FeatureItem[] = [
  {
    title: "Trusted Guidance",
    description:
      "Two decades of market intuition, so every offer, negotiation, and closing is handled with quiet confidence.",
    icon: "compass",
  },
  {
    title: "Curated Access",
    description:
      "A private portfolio of estates and residences you won't find on the open market, matched to how you actually live.",
    icon: "key",
  },
  {
    title: "Transparent Process",
    description:
      "Clear terms, honest counsel, and no surprises — from first showing to the final signature.",
    icon: "shield",
  },
  {
    title: "Lifelong Partnership",
    description:
      "The relationship doesn't end at closing. We stay close for whatever your address needs next.",
    icon: "handshake",
  },
];

export const properties: Property[] = [
  {
    id: "skyline-penthouse",
    name: "Skyline Penthouse",
    location: "Downtown Harbor",
    price: "$2.4M",
    type: "Penthouse",
    beds: 3,
    baths: 3,
    area: "3,200 sqft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "coastal-villa",
    name: "Coastal Villa",
    location: "Marina Bay",
    price: "$3.8M",
    type: "Villa",
    beds: 5,
    baths: 5,
    area: "5,600 sqft",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "urban-loft",
    name: "Urban Loft",
    location: "Arts District",
    price: "$980K",
    type: "Loft",
    beds: 2,
    baths: 2,
    area: "1,450 sqft",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "hillside-estate",
    name: "Hillside Estate",
    location: "North Ridge",
    price: "$5.2M",
    type: "Estate",
    beds: 6,
    baths: 7,
    area: "8,100 sqft",
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "garden-residence",
    name: "Garden Residence",
    location: "Old Town",
    price: "$1.6M",
    type: "Townhouse",
    beds: 4,
    baths: 3,
    area: "2,850 sqft",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "lakeside-manor",
    name: "Lakeside Manor",
    location: "Willow Creek",
    price: "$4.1M",
    type: "Manor",
    beds: 5,
    baths: 6,
    area: "6,400 sqft",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
  },
];

export const projects: Project[] = [
  {
    id: "the-meridian",
    name: "The Meridian",
    category: "Mixed-Use Tower",
    description:
      "A 42-storey landmark of glass and stone above the harbor, pairing private residences with a members-only sky terrace.",
    stat: "180",
    statLabel: "Private residences",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "willowbrook-estates",
    name: "Willowbrook Estates",
    category: "Gated Community",
    description:
      "Thirty-two low-density estate lots set around a restored wetland, designed for families who want land without leaving the city.",
    stat: "32",
    statLabel: "Estate lots",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "harbor-point",
    name: "Harbor Point Residences",
    category: "Waterfront Condominiums",
    description:
      "Floor-to-ceiling views over the marina, with a private dock and wellness club reserved exclusively for residents.",
    stat: "96",
    statLabel: "Waterfront units",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: "cedar-hollow",
    name: "Cedar Hollow",
    category: "Sustainable Housing",
    description:
      "A net-zero neighborhood of 60 homes built around shared courtyards, orchard walks, and a resident farm-to-table hall.",
    stat: "60",
    statLabel: "Net-zero homes",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1800&q=80",
  },
];

export const services: ServiceItem[] = [
  {
    id: "buying-selling",
    index: "01",
    title: "Buying & Selling",
    description:
      "End-to-end representation for every move — from off-market sourcing and private showings to negotiation and closing.",
    points: ["Private off-market access", "Full-service negotiation", "Closing coordination"],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "property-management",
    index: "02",
    title: "Property Management",
    description:
      "Discreet, hands-on stewardship of your residences — maintenance, staffing, and reporting handled without you lifting a finger.",
    points: ["Dedicated estate managers", "24/7 maintenance network", "Monthly reporting"],
    image:
      "https://images.unsplash.com/photo-1613553497126-a44624272024?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "investment-advisory",
    index: "03",
    title: "Investment Advisory",
    description:
      "Portfolio strategy grounded in real market data, helping you grow and diversify holdings with conviction.",
    points: ["Market & yield analysis", "Portfolio diversification", "Exit strategy planning"],
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "interior-consultation",
    index: "04",
    title: "Interior Consultation",
    description:
      "A curated design partner network that turns a new address into a finished home, on your timeline and your taste.",
    points: ["Design partner network", "Staging & styling", "Turnkey handover"],
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "amara-chen",
    name: "Amara Chen",
    role: "Skyline Penthouse, Downtown Harbor",
    quote:
      "The Address found us a home we didn't know existed and negotiated it before it ever hit the open market.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    background: properties[0].image,
    rating: 5,
  },
  {
    id: "daniel-reyes",
    name: "Daniel Reyes",
    role: "Hillside Estate, North Ridge",
    quote:
      "Every step felt considered. No pressure, no noise — just sharp advice exactly when we needed it.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    background: properties[3].image,
    rating: 5,
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    role: "Willowbrook Estates, Owner",
    quote:
      "They understood our family before they ever showed us a floor plan. That's the difference.",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80",
    background: projects[1].image,
    rating: 5,
  },
  {
    id: "marcus-lee",
    name: "Marcus Lee",
    role: "Harbor Point Residences",
    quote:
      "Sold above ask in eleven days. The team's read on timing and pricing was exact.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    background: projects[2].image,
    rating: 5,
  },
  {
    id: "sofia-marchetti",
    name: "Sofia Marchetti",
    role: "Coastal Villa, Marina Bay",
    quote:
      "White-glove from the first call. Our estate manager still checks in a year later.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80",
    background: properties[1].image,
    rating: 5,
  },
  {
    id: "julian-okafor",
    name: "Julian Okafor",
    role: "Cedar Hollow, Founding Resident",
    quote:
      "Investment advice that actually held up. Two years in, the numbers still track exactly as promised.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    background: projects[3].image,
    rating: 5,
  },
];
