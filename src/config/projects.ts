export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  position?: string;
  contain?: boolean;
};

export type ProjectCategory = "Residences" | "Design studies";

type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  type: string;
  setting: string;
  focus: string;
  summary: string;
  conceptHeading: string;
  concept: [string, string];
  cover: ProjectImage;
  gallery: [ProjectImage, ProjectImage];
};

export const featuredProject: Project = {
  slug: "the-courtyard-house",
  name: "The Courtyard House",
  category: "Residences",
  type: "Private residence",
  setting: "South Delhi",
  focus: "Courtyard living",
  summary: "A sandstone home that opens inward to gardens, terraces and changing light.",
  conceptHeading: "A garden at the heart of the home.",
  concept: [
    "Set on a leafy South Delhi lane, the concept uses deep balconies and timber screens to give the home a sense of privacy from the street. Toward the courtyard, larger openings bring light and greenery into the rooms used most often.",
    "Sandstone ties the street elevation to the inner terraces. The planting softens the edges of the building, while shaded outdoor rooms make it possible to spend time outside through more of the day.",
  ],
  cover: {
    src: "/illustrations/about-south-delhi.webp",
    alt: "Sandstone home with planted balconies and timber screens behind a mature tree",
    caption: "Street elevation",
    position: "center 55%",
  },
  gallery: [
    {
      src: "/illustrations/about-residence.webp",
      alt: "Planted sandstone terraces and timber screens overlooking a courtyard",
      caption: "Courtyard and planted terraces",
    },
    {
      src: "/illustrations/about-craft-detail.webp",
      alt: "Sunlight falling across vertical timber slats and a sandstone wall",
      caption: "Timber and sandstone detail",
    },
  ],
};

export const collectionProjects: Project[] = [
  {
    slug: "the-garden-house",
    name: "The Garden House",
    category: "Residences",
    type: "Private residence",
    setting: "Urban garden plot",
    focus: "Indoor–outdoor living",
    summary: "A home arranged around a lawn, shaded steps and generous openings.",
    conceptHeading: "Living rooms that open onto the garden.",
    concept: [
      "The concept brings the main living spaces down to garden level. A wide flight of shallow steps connects the terrace to the lawn, creating a place to sit as well as an easy route outdoors.",
      "A projecting upper floor shades the ground-floor glazing. Low planting along the terrace keeps the view open, and taller greenery at the edges gives the garden privacy.",
    ],
    cover: {
      src: "/property/property-3.jpeg",
      alt: "Contemporary house with wide garden steps and floor-to-ceiling windows",
      caption: "Garden elevation",
      position: "center 55%",
    },
    gallery: [
      {
        src: "/property/property-5.jpeg",
        alt: "Modern home with an overhanging terrace and planting around the entry",
        caption: "Reference for shaded terraces",
      },
      {
        src: "/illustrations/about-materials.webp",
        alt: "Stone and timber samples beside drawings and a small architectural model",
        caption: "Material studies",
      },
    ],
  },
  {
    slug: "the-verandah-house",
    name: "The Verandah House",
    category: "Residences",
    type: "Private residence",
    setting: "Tree-lined residential street",
    focus: "Shaded outdoor rooms",
    summary: "Deep balconies and timber screens give everyday life room to spill outdoors.",
    conceptHeading: "A place to sit between house and street.",
    concept: [
      "The verandah is the starting point for this concept. A broad canopy shelters the upper floor and gives the family a place to sit outside, while planting and timber help screen neighbouring views.",
      "A palette of stone, timber and light plaster makes the depth of the facade easy to read. As the sun moves, the roof and screens cast shifting shadows across the front of the house.",
    ],
    cover: {
      src: "/property/property-2.jpeg",
      alt: "Residence with a deep timber canopy, stone cladding and planted balconies",
      caption: "Front elevation",
      position: "center 45%",
    },
    gallery: [
      {
        src: "/property/property-4.jpeg",
        alt: "Sheltered entrance framed by a broad canopy, timber and low planting",
        caption: "Reference for a sheltered arrival",
      },
      {
        src: "/illustrations/about-craft-detail.webp",
        alt: "Timber slats beside textured sandstone in warm sunlight",
        caption: "Material reference for the timber screen",
      },
    ],
  },
  {
    slug: "the-staircase-study",
    name: "The Staircase Study",
    category: "Design studies",
    type: "Interior study",
    setting: "Residential interior",
    focus: "Daylight and circulation",
    summary: "A sculptural stair that draws daylight through the centre of a home.",
    conceptHeading: "An everyday route shaped by light.",
    concept: [
      "This study places a curved stair against a tall opening so that the light changes as you move between floors. The pale surfaces catch that light, and a slender railing keeps the curve visible from below.",
      "The landing is wide enough to pause at the window. Framed views between floors help connect the rooms around the stair without giving up the privacy of individual spaces.",
    ],
    cover: {
      src: "/illustrations/staircase-study.webp",
      alt: "Architectural model of a pale curved stair beside tall openings",
      caption: "Staircase model",
      contain: true,
    },
    gallery: [
      {
        src: "/illustrations/courtyard-maquette.webp",
        alt: "Architectural model showing a tall opening beside a low courtyard wing",
        caption: "Reference model for a double-height opening",
        contain: true,
      },
      {
        src: "/illustrations/about-materials.webp",
        alt: "Pale architectural model and material samples in raking sunlight",
        caption: "Surface and daylight studies",
      },
    ],
  },
];

export const projects = [featuredProject, ...collectionProjects];
