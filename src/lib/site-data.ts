export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/contact#privacy-note" },
] as const;

export const HERO_COPY = {
  eyebrow: "BRAND NERVE · DIGITAL GROWTH STUDIO",
  headlineLead: "Make your brand",
  headlineAccent: "impossible to overlook.",
  supportingText:
    "Brand Nerve brings strategy, design, development, and digital marketing together to help ambitious businesses show up clearly and grow with purpose.",
  primaryCta: {
    label: "Let’s talk about your project",
    href: "/contact",
  },
  secondaryLink: {
    label: "Explore what we do",
    href: "/services",
  },
  smallLine:
    "Clear thinking. Distinctive creative. Digital built to move you forward.",
} as const;

export const INTRO_COPY = {
  eyebrow: "Who we are",
  headingLead: "Good growth starts with a brand",
  headingAccent: "people remember.",
  paragraphs: [
    "A strong business deserves more than a forgettable online presence. We help you find the right story, shape a distinctive identity, and turn it into digital experiences that make it easier for the right people to choose you.",
    "From the first strategy conversation to launch and beyond, we connect the pieces so your brand feels consistent wherever customers meet it.",
  ],
} as const;

export const SERVICES_SECTION_COPY = {
  eyebrow: "Services",
  headingLead: "Everything your",
  headingAccent: "next stage needs.",
  intro:
    "Bring us in for a focused project or to connect the full picture. We’ll help you find the right starting point.",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "brand-strategy",
    title: "Brand strategy",
    description:
      "Get clear on your audience, positioning, and message—so your brand knows what it stands for and who it’s for.",
    image: "/images/home/service-strategy.jpg?v=2",
    imageAlt: "Brand strategy studio desk with connected audience flow cards, gold pins, and notebook",
  },
  {
    number: "02",
    slug: "brand-identity",
    title: "Brand identity and design",
    description:
      "Build a distinctive visual system that feels true to your business and stays consistent across every touchpoint.",
    image: "/images/home/service-identity.jpg?v=2",
    imageAlt: "Dark and gold brand identity stationery, packaging, color swatches, and tablet geometric grid",
  },
  {
    number: "03",
    slug: "web-design",
    title: "Web design and development",
    description:
      "Create a considered, responsive website that tells your story clearly and makes the next step easy.",
    image: "/images/home/service-web.jpg?v=2",
    imageAlt: "Matte black laptop and smartphone displaying a dark and gold responsive website layout",
  },
  {
    number: "04",
    slug: "digital-marketing",
    title: "Digital marketing",
    description:
      "Reach and engage the people who matter with a joined-up approach to content, campaigns, and digital channels.",
    image: "/images/home/service-marketing.jpg?v=2",
    imageAlt: "Widescreen dark studio monitor showing golden campaign growth curves, reach rings, and channel network",
  },
  {
    number: "05",
    slug: "content-creative",
    title: "Content and creative",
    description:
      "Give your brand a more consistent voice and a steady stream of thoughtful, on-brand creative.",
    image: "/images/home/service-creative.jpg?v=2",
    imageAlt: "Dark creative production studio with cinema camera, warm studio lighting, and visual storyboards",
  },
];

export const MARQUEE_ITEMS = [
  "Brand Strategy",
  "Brand Identity & Design",
  "Web Design & Development",
  "Digital Marketing",
  "Content & Creative",
] as const;

export const APPROACH_SECTION_COPY = {
  eyebrow: "Approach",
  headingLead: "A clear process.",
  headingAccent: "A closer partnership.",
} as const;

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start by listening. We learn about your business, your audience, your goals, and what’s getting in the way.",
  },
  {
    number: "02",
    title: "Find the direction",
    description:
      "We turn what we learn into a focused strategy, a clear plan, and creative direction your team can get behind.",
  },
  {
    number: "03",
    title: "Make it real",
    description:
      "We design, write, and build the pieces your brand needs, keeping the work connected from start to finish.",
  },
  {
    number: "04",
    title: "Keep moving",
    description:
      "After launch, we help you learn from what’s working and identify where to go next.",
  },
];

export const WHY_COPY = {
  eyebrow: "Why Brand Nerve",
  headingLead: "Creative work with a",
  headingAccent: "reason behind it.",
  paragraphs: [
    "We believe the best marketing starts with understanding—not guesswork. Brand Nerve brings clear thinking and strong creative together, so every part of your online presence has a job to do.",
    "You’ll get a collaborative partner, a considered point of view, and work shaped around your business—not a one-size-fits-all formula.",
  ],
} as const;

export const CONTACT_COPY = {
  eyebrow: "Start a project",
  heading: "Ready to give your brand a little more nerve?",
  headingLead: "Ready to give your brand a little",
  headingAccent: "more nerve?",
  body: "Tell us where you want to go. We’ll help you work out what to do next.",
  buttonLabel: "Start a conversation",
  smallLine:
    "Have a project in mind, or just want to explore an idea? We’d love to hear from you.",
  pillars: [
    {
      number: "01",
      text: "Clear thinking from the very first conversation",
    },
    {
      number: "02",
      text: "Focused projects or full brand and digital partnerships",
    },
    {
      number: "03",
      text: "Work shaped around your business—not a formula",
    },
  ],
  privacyNote:
    "The details you share in this form are used only to respond to your inquiry and discuss your project.",
} as const;

export const FOOTER_COPY = {
  description:
    "Brand Nerve helps businesses build stronger brands and grow their digital presence through strategy, design, development, and marketing.",
} as const;
