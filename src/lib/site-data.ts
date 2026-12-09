export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  packageName: string;
  startingPrice: string;
  priceSuffix?: string;
  description: string;
  deliverables: string[];
  note?: string;
  ctaLabel: string;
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
  headingLead: "The right support for",
  headingAccent: "your next move.",
  intro:
    "Some projects need one clear piece of the puzzle. Others need a joined-up approach. Wherever you’re starting, we’ll help you find the work that makes the biggest difference.",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "brand-strategy",
    title: "Brand strategy",
    packageName: "Brand Starter",
    startingPrice: "₹7,500",
    description:
      "Get clear on who your business serves, what makes it different, and how to talk about it.",
    deliverables: [
      "Discovery call",
      "Audience and competitor overview",
      "Positioning and key message",
      "Tagline options",
      "Simple brand direction",
      "One revision round",
    ],
    ctaLabel: "Explore this package",
    image: "/images/home/service-strategy.jpg?v=3",
    imageAlt: "Sunlit wooden strategy desk with open notebooks, paper cards, pen, and ceramic coffee cup",
  },
  {
    number: "02",
    slug: "brand-identity",
    title: "Brand identity and design",
    packageName: "Identity Essentials",
    startingPrice: "₹15,000",
    description:
      "Turn your brand strategy into a distinctive visual identity that feels consistent across every touchpoint.",
    deliverables: [
      "Primary logo and secondary logo variation",
      "Colour palette",
      "Typography selection",
      "Basic brand guidelines",
      "Social profile image",
      "Two revision rounds",
    ],
    ctaLabel: "Explore this package",
    image: "/images/home/service-identity.jpg?v=3",
    imageAlt: "Natural-light designer desk with cotton paper stationery samples, linen and cardstock swatches, steel ruler, and wooden pencil",
  },
  {
    number: "03",
    slug: "web-design",
    title: "Web design and development",
    packageName: "Website Launch",
    startingPrice: "₹25,000",
    description:
      "Get a polished, mobile-friendly website that explains your services clearly and makes it easy for visitors to contact you.",
    deliverables: [
      "Up to three pages",
      "Responsive design for mobile and desktop",
      "Contact form",
      "Basic on-page SEO setup",
      "Social media links",
      "Two revision rounds",
    ],
    note: "The client provides the final website copy and images.",
    ctaLabel: "Explore this package",
    image: "/images/home/service-web.jpg?v=3",
    imageAlt: "Web designer working at a sunlit wooden desk with laptop, smartphone, pencil wireframe sketchbook, and coffee mug",
  },
  {
    number: "04",
    slug: "digital-marketing",
    title: "Digital marketing",
    packageName: "Marketing Kickstart",
    startingPrice: "₹12,000",
    priceSuffix: "per month",
    description:
      "Start showing up consistently online with a practical monthly marketing plan.",
    deliverables: [
      "One digital channel",
      "Monthly content calendar",
      "Up to eight posts or creative assets",
      "Captions for each post",
      "Basic scheduling",
      "Monthly performance summary",
    ],
    note: "The paid advertising budget is not included.",
    ctaLabel: "Explore this package",
    image: "/images/home/service-marketing.jpg?v=3",
    imageAlt: "Two marketing strategists reviewing a digital campaign together on a laptop in a sunlit studio",
  },
  {
    number: "05",
    slug: "content-creative",
    title: "Content and creative",
    packageName: "Content Starter",
    startingPrice: "₹8,000",
    description:
      "Create useful, on-brand content to make your communication more consistent and recognisable.",
    deliverables: [
      "Up to five social captions or short-form content pieces",
      "One content direction",
      "Platform-ready copy",
      "One revision round",
    ],
    ctaLabel: "Explore this package",
    image: "/images/home/service-creative.jpg?v=3",
    imageAlt: "Behind-the-scenes daylight creative production studio with cinema camera on tripod, light diffuser, and styled tabletop set",
  },
];

export const SERVICES_PRICING_NOTE =
  "Prices are starting estimates. Final pricing depends on the project scope and will be confirmed before work begins. Domain, hosting, paid advertising budgets, third-party costs, and premium software are not included unless mentioned in your proposal.";

export const SERVICES_PAGE_HERO_COPY = {
  eyebrow: "Brand Nerve · What We Do",
  title: "Services",
  subtitle:
    "From a sharper brand story to a website built for what’s next, we bring the right creative and digital skills together to help your business move forward.",
} as const;

export const SERVICES_PAGE_APPROACH_COPY = {
  eyebrow: "Our Approach",
  headingLead: "Good work starts with",
  headingAccent: "listening.",
  intro:
    "We keep the process collaborative and straightforward. You bring your knowledge of the business; we bring fresh eyes, clear thinking, and the skills to move the work forward.",
  steps: [
    {
      number: "01",
      title: "Get to know your business",
      description:
        "We start with a conversation about where you are, who you want to reach, and what you’d like to change. No assumptions—just the right questions.",
    },
    {
      number: "02",
      title: "Find the focus",
      description:
        "Together, we decide what matters most. You’ll get a clear direction and a practical plan shaped around your goals, audience, and priorities.",
    },
    {
      number: "03",
      title: "Make the work",
      description:
        "We bring the plan to life, sharing progress and inviting your input along the way. Strategy, design, content, and development stay connected throughout.",
    },
    {
      number: "04",
      title: "Keep building",
      description:
        "When the work is out in the world, we can help you review what’s resonating and decide what would be useful to do next.",
    },
  ] as ApproachStep[],
} as const;

export const SERVICES_PAGE_CTA_COPY = {
  eyebrow: "Have a project in mind?",
  heading: "Not sure which package is right for you?",
  body: "Tell us about your needs and budget. We’ll suggest a practical place to start.",
  buttonLabel: "Start a conversation",
  smallLine: "Big brief or early idea, you’re welcome to get in touch.",
} as const;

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
    "Brand Nerve helps businesses build clearer brands and stronger digital experiences through strategy, design, development, and marketing.",
} as const;
