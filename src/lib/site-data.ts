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

export interface TestimonialItem {
  id: string;
  number: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  service: string;
  quote: string;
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
  eyebrow: "Our Services",
  headingLead: "The right digital support,",
  headingAccent: "all in one place.",
  intro:
    "Whether you need a new website, stronger visibility in search, or video content for social media, we’ll help you focus on the work that fits your goals and budget.",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "website-design",
    title: "Website Design",
    packageName: "Website Essentials",
    startingPrice: "₹25,000",
    description:
      "A clear, modern website that introduces your business and makes it easy for customers to take the next step.",
    deliverables: [
      "Up to five pages",
      "Mobile-friendly design",
      "Contact form",
      "Basic on-page SEO setup",
      "Social media links",
      "Two revision rounds",
    ],
    note: "The client provides final website copy and images.",
    ctaLabel: "Discuss your website",
    image: "/images/home/service-web.jpg?v=3",
    imageAlt: "Web designer working at a sunlit wooden desk with laptop, smartphone, pencil wireframe sketchbook, and coffee mug",
  },
  {
    number: "02",
    slug: "seo",
    title: "SEO",
    packageName: "SEO Foundation",
    startingPrice: "₹10,000",
    priceSuffix: "per month",
    description:
      "Improve the foundations that help search engines understand your website and help customers find your business.",
    deliverables: [
      "Website and keyword review",
      "On-page SEO recommendations",
      "Page title and meta description updates",
      "Basic technical SEO checks",
      "Monthly progress summary",
    ],
    ctaLabel: "Discuss SEO",
    image: "/images/home/service-seo.jpg",
    imageAlt: "Daylight studio desk with laptop, notebook, pen, glasses, and coffee mug for SEO planning and website review",
  },
  {
    number: "03",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    packageName: "Social Starter",
    startingPrice: "₹12,000",
    priceSuffix: "per month",
    description:
      "Show up more consistently on social media with thoughtful content planned around your business and audience.",
    deliverables: [
      "One social media platform",
      "Monthly content calendar",
      "Up to eight posts per month",
      "Captions and creative assets",
      "Basic scheduling",
      "Monthly performance summary",
    ],
    note: "Paid advertising spend and community management are not included unless agreed separately.",
    ctaLabel: "Discuss social media",
    image: "/images/home/service-marketing.jpg?v=3",
    imageAlt: "Two marketing strategists planning a social media content calendar together on a laptop in a sunlit studio",
  },
  {
    number: "04",
    slug: "content-creative",
    title: "Content and Creative",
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
    ctaLabel: "Discuss content & creative",
    image: "/images/home/service-creative.jpg?v=3",
    imageAlt: "Behind-the-scenes daylight creative production studio with cinema camera on tripod, light diffuser, and styled tabletop set",
  },
  {
    number: "05",
    slug: "video-editing",
    title: "Video Editing",
    packageName: "Video Edit Starter",
    startingPrice: "₹1,500",
    priceSuffix: "per video",
    description:
      "Turn your raw footage into a polished video that’s ready to share with your audience.",
    deliverables: [
      "Editing of one client-provided video",
      "Basic cuts and pacing",
      "Music from an agreed source",
      "Captions or subtitles",
      "One revision round",
      "Export in one agreed format",
    ],
    note: "Price may vary based on video length and editing requirements.",
    ctaLabel: "Discuss video editing",
    image: "/images/home/service-video-editing.jpg",
    imageAlt: "Video editor working at a sunlit studio desk with editing monitor, keyboard, and studio headphones",
  },
  {
    number: "06",
    slug: "ai-videos",
    title: "AI Videos",
    packageName: "AI Video Starter",
    startingPrice: "₹3,000",
    priceSuffix: "per video",
    description:
      "Create original AI-assisted video content for campaigns, explainers, or social media—planned around your idea and brand.",
    deliverables: [
      "Creative concept and prompt direction",
      "One short AI-generated video",
      "Basic editing and finishing",
      "One revision round",
      "Export in one agreed format",
    ],
    note: "Final scope depends on video length, style, and generation requirements.",
    ctaLabel: "Discuss AI videos",
    image: "/images/home/service-ai-videos.jpg",
    imageAlt: "Creative director workspace with studio monitor showing visual video storyboards alongside notebook and camera lens",
  },
];

export const SERVICES_PRICING_NOTE =
  "Prices are starting estimates. Final pricing depends on the project scope and will be confirmed before work begins. Domain, hosting, paid advertising budgets, third-party costs, and premium software are not included unless stated in your proposal.";

export const SERVICES_PAGE_HERO_COPY = {
  eyebrow: "Brand Nerve · What We Do",
  title: "Digital services to help your business grow.",
  subtitle:
    "From a better website to content that earns attention, we help your business show up clearly and consistently online.",
} as const;

export const SERVICES_PAGE_APPROACH_COPY = {
  eyebrow: "A Simple Process",
  headingLead: "Clear steps.",
  headingAccent: "Collaborative work.",
  steps: [
    {
      number: "01",
      title: "Tell us what you need",
      description:
        "Share your goals, audience, timing, and budget. We’ll ask questions to understand what would be most useful.",
    },
    {
      number: "02",
      title: "Agree on the scope",
      description:
        "We’ll recommend a package or prepare a tailored scope, with deliverables, timing, and price confirmed before work begins.",
    },
    {
      number: "03",
      title: "Make and refine",
      description:
        "We’ll work through the agreed deliverables and gather your feedback at the planned review points.",
    },
    {
      number: "04",
      title: "Deliver and plan ahead",
      description:
        "You’ll receive the finished work and any agreed handover materials, along with suggestions for what to do next.",
    },
  ] as ApproachStep[],
} as const;

export const SERVICES_PAGE_CTA_COPY = {
  eyebrow: "Have a project in mind?",
  heading: "Let’s find the right place to start.",
  body: "Tell us what you’re hoping to create or improve. We’ll help you choose a service and scope that makes sense for your goals and budget.",
  buttonLabel: "Start a conversation",
} as const;

export const MARQUEE_ITEMS = [
  "Website Design",
  "SEO",
  "Social Media Marketing",
  "Content & Creative",
  "Video Editing",
  "AI Videos",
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

export const TESTIMONIALS_COPY = {
  eyebrow: "Client Testimonials",
  headingLead: "Hear what clients say about",
  headingAccent: "working with us.",
  subtitle:
    "Clear communication, thoughtful creative, and practical digital work—told in their words.",
} as const;

// Sample client testimonials — replace with your own real client quotes, names, and companies when ready.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "aarav-mehta",
    number: "01",
    name: "Aarav Mehta",
    initials: "AM",
    role: "Founder",
    company: "Kaveri Craft Co.",
    service: "Website Design",
    quote:
      "Brand Nerve turned a scattered brief into a calm, clear website our customers immediately understood. Communication stayed transparent from the first wireframe right through to launch.",
  },
  {
    id: "neha-kulkarni",
    number: "02",
    name: "Neha Kulkarni",
    initials: "NK",
    role: "Co-founder",
    company: "Solis Wellness",
    service: "Social Media Marketing",
    quote:
      "We finally have a steady rhythm on social media without guessing what to post every week. The content feels genuinely aligned with our voice and makes every review effortless.",
  },
  {
    id: "rohan-deshmukh",
    number: "03",
    name: "Rohan Deshmukh",
    initials: "RD",
    role: "Managing Partner",
    company: "Verve Advisory",
    service: "SEO & Web Structure",
    quote:
      "Working with Brand Nerve felt like having an extension of our own team. They cleaned up our site structure and search foundations with practical recommendations we could actually act on.",
  },
  {
    id: "ananya-iyer",
    number: "04",
    name: "Ananya Iyer",
    initials: "AI",
    role: "Creative Lead",
    company: "Loom & Clay",
    service: "Content & Video Editing",
    quote:
      "Every short-form edit and creative piece came back sharp, well-paced, and true to how we want to sound. They take time to listen carefully before touching design or cuts.",
  },
];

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
