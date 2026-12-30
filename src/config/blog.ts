type BlogPost = {
  slug: string;
  category: string;
  title: string;
  intro: string;
  image: { src: string; alt: string; caption: string; contain?: boolean };
  sections: { id: string; title: string; paragraphs: string[] }[];
  takeaway: { title: string; items: string[] };
};

export const blogPosts: [BlogPost, ...BlogPost[]] = [
  {
    slug: "reading-a-site-before-you-build",
    category: "Land & context",
    title: "Reading a site before you build",
    intro: "A first visit is a chance to notice how light, trees, neighbouring homes, and the street might shape daily life on a plot.",
    image: {
      src: "/illustrations/about-south-delhi.webp",
      alt: "Sandstone balconies shaded by a mature tree on a residential lane",
      caption: "South Delhi residence concept",
    },
    sections: [
      {
        id: "begin-at-the-street",
        title: "Begin at the street",
        paragraphs: [
          "Approach the plot on foot. Notice where the street gets busy, where there is shade, and what you can see from the gate. Imagine making that short journey with groceries, coming home late, or welcoming a visitor. These everyday uses can help you decide where the entrance and the first private space should sit.",
          "Take one photo from the street and another looking back from the plot. They capture different things, and both will help when you discuss the arrival with your design team.",
        ],
      },
      {
        id: "look-up-and-across",
        title: "Look up and across",
        paragraphs: [
          "A mature tree can make a terrace inviting, while a facing window might affect how comfortable you feel using it. Make a rough sketch of trees, neighbouring windows, and the views you would like to keep. Pay attention to what happens above eye level as well as at the ground.",
          "If you can, return at another time of day. A shaded corner at noon may be the sunniest part of the site later in the afternoon. Note what changes between visits.",
        ],
      },
      {
        id: "bring-observations-to-the-brief",
        title: "Bring your observations to the brief",
        paragraphs: [
          "Turn your notes into a few questions. Where could you sit outside in the evening? Which rooms would benefit from a quieter outlook? What would you like to see when you come through the door? A few specific observations can give the first design conversation a clearer direction.",
        ],
      },
    ],
    takeaway: {
      title: "What to record on a site visit",
      items: [
        "Label each photo with the time of day and the direction you were facing.",
        "Mark a sunny spot, a shaded spot, and a view you would like to keep.",
        "Write down one question to revisit with your design team before drawing a plan.",
      ],
    },
  },
  {
    slug: "choosing-materials-for-everyday-living",
    category: "Materials & craft",
    title: "Choosing materials for everyday living",
    intro: "Start with the rooms you use most and the surfaces you touch every day. A material palette is easier to judge when you see it in that context.",
    image: {
      src: "/illustrations/about-materials.webp",
      alt: "Stone and timber samples with architectural drawings on a worktable",
      caption: "Architectural materials study",
    },
    sections: [
      {
        id: "consider-how-each-room-is-used",
        title: "Consider how each room is used",
        paragraphs: [
          "Begin with a few specific moments. What do you want underfoot when you come in from outside? Where will you set a hot cup or put down wet shoes? Which surface will children or pets use most? Thinking through these details makes it easier to talk about upkeep and the feel of a finish.",
          "Set aside finishes that need more care than you are comfortable giving them. Ask to see examples of how your preferred surfaces look after they have been used for some time.",
        ],
      },
      {
        id: "put-the-samples-together",
        title: "Put the samples together",
        paragraphs: [
          "Lay the stone, wood, and hardware samples side by side. Look at them during the day and under the lighting you expect to use in the evening. A timber sample that feels neutral on its own may read warmer next to a pale stone. Small decisions about tone are easier to make while everything is on the table.",
          "Stand tall samples upright and lay flooring samples flat. How light falls on each surface can change the way its grain and texture appear.",
        ],
      },
      {
        id: "decide-how-the-finishes-meet",
        title: "Decide how the finishes meet",
        paragraphs: [
          "Ask how the flooring changes at the doorway, how the countertop ends, or how the handle sits against the timber. A simple drawing or sample of the junction can reveal decisions the material board leaves open. Resolve the details you will see and touch most often while there is still time to adjust them.",
        ],
      },
    ],
    takeaway: {
      title: "Make a sample board you can use",
      items: [
        "Label samples with the room, material, and finish so you can compare them later.",
        "Keep one photo of the chosen palette and one close-up of each surface.",
        "Note how each finish needs to be cleaned and ask whether replacement pieces will be available.",
      ],
    },
  },
  {
    slug: "preparing-a-brief-for-your-home",
    category: "Planning a home",
    title: "Preparing a brief for your home",
    intro: "The best starting material for a design conversation is a clear picture of how you live, what you need, and where you are open to ideas.",
    image: {
      src: "/illustrations/courtyard-maquette.webp",
      alt: "Architectural model of a courtyard home with stone walls and timber screens",
      caption: "Courtyard residence study",
      contain: true,
    },
    sections: [
      {
        id: "describe-a-normal-day",
        title: "Describe a normal day",
        paragraphs: [
          "Consider what happens in the home from morning to night. Who needs a quiet place to work? Where do people spend time together? How often do you have overnight guests? Specific habits give the design team more to work with than a room list alone.",
          "Make a note of what works well in your current home. A quiet breakfast corner or a useful bit of storage near the door can be as revealing as the things you want to change.",
        ],
      },
      {
        id: "name-the-priorities",
        title: "Name the priorities",
        paragraphs: [
          "Choose a few requirements that matter most, such as a ground-floor bedroom or a place to sit outside. Then list the things you would enjoy if the plan allows. Talk through those priorities with anyone else who will live there, especially where different routines overlap.",
          "Bring a handful of reference images and say what caught your eye. It might be the soft light in a stairwell, the privacy of a courtyard, or the way a kitchen opens to a dining table. That context helps your team interpret the image.",
        ],
      },
      {
        id: "bring-what-you-already-know",
        title: "Bring what you already know",
        paragraphs: [
          "Share the location, any drawings you have, and the timing you are hoping for. A first conversation is also a place to name what still needs deciding. A short brief with clear priorities and questions gives the team something useful to build on.",
        ],
      },
    ],
    takeaway: {
      title: "What to put in a one-page brief",
      items: [
        "Name the people who will use the home and one daily routine the design should support.",
        "List three must-haves and one thing you would be willing to trade for them.",
        "Add a preferred move-in date, any dates that are fixed, and the first question you want answered.",
      ],
    },
  },
];
