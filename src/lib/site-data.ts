export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  seoTitle: string;
  valueProposition: string;
  shortExplanation: string;
  packageName: string;
  startingPrice: string;
  priceSuffix?: string;
  description: string;
  problemSolved: string;
  deliverables: string[];
  keyBenefits: string[];
  idealClients: string;
  note?: string;
  ctaLabel: string;
  overviewCtaLabel: string;
  image: string;
  imageAlt: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyPillar {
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
  verified: boolean;
}

export type WorkCategory =
  | "Website Design"
  | "SEO"
  | "Social Media Marketing"
  | "Content & Creative"
  | "Video Editing"
  | "AI Videos";

export interface WorkShowcaseItem {
  id: string;
  number: string;
  client: string;
  title: string;
  categories: WorkCategory[];
  scopeLabel: string;
  liveUrl?: string;
  liveDomain?: string;
  summary: string;
  objective: string;
  direction: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface VideoReelItem {
  id: string;
  number: string;
  title: string;
  channel: string;
  platform: "YouTube Shorts" | "Instagram Reels" | "Reels & Shorts";
  youtubeUrl: string;
}

export interface AiVideoItem {
  id: string;
  number: string;
  title: string;
  channel: string;
  platform: "YouTube Shorts" | "Instagram Reels";
  url: string;
  fallbackImage?: string;
}

export interface YouTubeShowcaseItem {
  id: string;
  title: string;
  channel: string;
  category: "Long Video" | "YouTube Short" | "Video Edit" | "AI Video";
  youtubeUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_BRAND = {
  name: "Brands Nerve",
  positioning: "Creative Digital Growth Agency",
  tagline: "Clear thinking. Distinctive creative. Digital built to move you forward.",
  siteUrl: "https://brandsnerve.vercel.app",
  areaServed: ["India", "Worldwide"],
  phone: "+91-9588798848",
  phoneHref: "tel:+919588798848",
  address: "Sector 11, Gurugram-Haryana 122001",
  structuredAddress: {
    streetAddress: "Sector 11",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122001",
    addressCountry: "IN",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/services#faq" },
  { label: "Privacy", href: "/contact#privacy-note" },
] as const;

export const HERO_COPY = {
  eyebrow: "BRANDS NERVE · CREATIVE DIGITAL GROWTH AGENCY",
  headlineLead: "Make your brand",
  headlineAccent: "impossible to overlook.",
  supportingParagraphs: [
    "Brands Nerve is a creative digital growth agency helping businesses build a stronger online presence through strategic social media marketing, performance marketing, SEO, website development, graphic design, content creation, and AI-powered video production.",
    "We combine creative thinking, digital expertise, and marketing strategy to help brands improve visibility, connect with their audience, and create meaningful business opportunities.",
  ],
  supportingText:
    "Brands Nerve is a creative digital growth agency helping businesses build a stronger online presence through strategic social media marketing, performance marketing, SEO, website development, graphic design, content creation, and AI-powered video production.",
  primaryCta: {
    label: "Let’s Grow Your Business",
    href: "/contact",
  },
  secondaryLink: {
    label: "Explore Our Services",
    href: "/services",
  },
  smallLine:
    "Clear thinking. Distinctive creative. Digital built to move you forward.",
} as const;

export const INTRO_COPY = {
  eyebrow: "Who We Are",
  headingLead: "Good growth starts with a brand",
  headingAccent: "people remember.",
  paragraphs: [
    "A strong business deserves more than a disconnected website or forgettable social feed. Whether you run a healthcare clinic, a growing startup, or an established service company, people decide how much they trust you within seconds of finding you online.",
    "We connect strategy, creativity, and digital execution so every touchpoint pulls in the same direction. By understanding your business objectives and audience first, we shape websites, search structure, content, and video that make it straightforward for the right customers to choose you.",
  ],
} as const;

export const HOME_SERVICES_OVERVIEW_COPY = {
  eyebrow: "Core Services",
  headingLead: "Everything your brand needs",
  headingAccent: "to grow digitally.",
  intro:
    "Eight focused digital capabilities designed to strengthen visibility, sharpen your visual presence, and turn attention into qualified business enquiries.",
} as const;

export const SERVICES_SECTION_COPY = {
  eyebrow: "Packages & Deliverables",
  headingLead: "Clear digital packages,",
  headingAccent: "transparent starting prices.",
  intro:
    "Explore Website Design, SEO, Social Media Marketing, Performance Marketing, Content Writing, Graphic Design, Video Editing, and AI Video Production—each clearly scoped around your goals and budget.",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "website-design",
    title: "Website Design & Development",
    seoTitle: "Business Website Design & Responsive Development",
    valueProposition:
      "Turn first-time visitors into qualified enquiries with a fast, structured website.",
    shortExplanation:
      "Mobile-responsive business websites and landing pages designed for clarity, credibility, and effortless contact.",
    packageName: "Website Essentials",
    startingPrice: "₹25,000",
    description:
      "A clear, modern, responsive website designed around your customers—combining thoughtful navigation, clean visual hierarchy, and on-page search foundations so visitors immediately grasp what you do and how to reach you.",
    problemSolved:
      "Replaces outdated layouts, confusing navigation, and slow mobile pages that cost your business credibility and enquiries.",
    deliverables: [
      "Up to five pages",
      "Mobile-friendly design",
      "Contact form",
      "Basic on-page SEO setup",
      "Social media links",
      "Two revision rounds",
    ],
    keyBenefits: [
      "Professional first impression on desktop and mobile devices",
      "Clear page structure guiding visitors toward inquiry forms",
      "Search-ready headings and metadata from launch day",
    ],
    idealClients:
      "SMEs, healthcare clinics, doctors, real estate firms, consultants, and startups launching or refreshing their site.",
    note: "The client provides final website copy and images.",
    ctaLabel: "Discuss Website Design",
    overviewCtaLabel: "Explore Website Design",
    image: "/images/home/service-web.jpg?v=3",
    imageAlt:
      "Web designer planning a responsive business website wireframe on laptop and sketchbook at a sunlit studio desk",
  },
  {
    number: "02",
    slug: "seo",
    title: "Search Engine Optimisation (SEO)",
    seoTitle: "On-Page & Technical SEO Services",
    valueProposition:
      "Help high-intent customers discover your business organically when they search.",
    shortExplanation:
      "Keyword research, clean site structure, and on-page SEO updates built for sustainable search visibility.",
    packageName: "SEO Foundation",
    startingPrice: "₹10,000",
    priceSuffix: "per month",
    description:
      "Practical on-page and technical SEO services built to help search engines index your pages accurately and help prospective buyers find your services—without shortcuts or unrealistic ranking promises.",
    problemSolved:
      "Fixes missing metadata, weak keyword targeting, and unstructured service pages that keep capable businesses invisible in search.",
    deliverables: [
      "Website and keyword review",
      "On-page SEO recommendations",
      "Page title and meta description updates",
      "Basic technical SEO checks",
      "Monthly progress summary",
    ],
    keyBenefits: [
      "Pages structured around real customer search intent",
      "Cleaner titles, descriptions, and internal page hierarchy",
      "Transparent monthly reporting with practical next actions",
    ],
    idealClients:
      "Clinics, local service businesses, consultants, e-commerce brands, and growing companies seeking long-term organic visibility.",
    ctaLabel: "Discuss SEO Services",
    overviewCtaLabel: "Explore SEO Services",
    image: "/images/home/service-seo.jpg",
    imageAlt:
      "SEO strategist reviewing website keyword research, page structure, and analytics notes on a laptop",
  },
  {
    number: "03",
    slug: "social-media-marketing",
    title: "Social Media Marketing & Management",
    seoTitle: "Social Media Marketing & Account Management",
    valueProposition:
      "Show up consistently across social feeds with content people recognise and trust.",
    shortExplanation:
      "Monthly content calendars, visual post design, captions, and scheduling tailored to your brand voice.",
    packageName: "Social Starter",
    startingPrice: "₹12,000",
    priceSuffix: "per month",
    description:
      "End-to-end social media management for Instagram, Facebook, or your primary channel—pairing planned monthly themes, branded post design, and thoughtful captions so your business never goes quiet or off-brand.",
    problemSolved:
      "Eliminates sporadic last-minute posting and disjointed visuals that fail to build audience familiarity or authority.",
    deliverables: [
      "One social media platform",
      "Monthly content calendar",
      "Up to eight posts per month",
      "Captions and creative assets",
      "Basic scheduling",
      "Monthly performance summary",
    ],
    keyBenefits: [
      "Recognisable visual identity across every feed post and reel cover",
      "Consistent monthly publishing without internal team bottlenecks",
      "Clear content pillars aligned with customer questions and offers",
    ],
    idealClients:
      "Healthcare practices, lifestyle and e-commerce brands, real estate advisors, founders, and local businesses.",
    note: "Paid advertising spend and community management are not included unless agreed separately.",
    ctaLabel: "Discuss Social Media",
    overviewCtaLabel: "Explore Social Media",
    image: "/images/home/service-marketing.jpg?v=3",
    imageAlt:
      "Social media strategists collaborating over a monthly content calendar and creative campaign assets on a laptop",
  },
  {
    number: "04",
    slug: "performance-marketing",
    title: "Performance Marketing",
    seoTitle: "Meta & Google Ads Campaign Management",
    valueProposition:
      "Reach high-intent buyers faster with structured, measurable paid ad campaigns.",
    shortExplanation:
      "Targeted Meta and Google Ads setup, audience structuring, creative testing, and clear monthly reporting.",
    packageName: "Performance Starter",
    startingPrice: "₹12,000",
    priceSuffix: "per month",
    description:
      "Focused Meta and Google Ads campaign management built around your commercial priorities—structuring audiences, ad copy, landing-page alignment, and weekly optimisations to attract relevant leads without wasted ad spend.",
    problemSolved:
      "Stops guesswork ad boosting and poorly targeted campaigns that drain budget without bringing qualified enquiries.",
    deliverables: [
      "Meta & Google Ads account review and setup",
      "Audience targeting and campaign structure",
      "Ad copy variations and creative guidance",
      "Conversion tracking and pixel verification",
      "Ongoing bid & budget optimisation",
      "Monthly performance report",
    ],
    keyBenefits: [
      "Clear campaign structure focused on qualified lead or inquiry intent",
      "Consistent monitoring to reduce wasted clicks and refine targeting",
      "Transparent monthly reporting separating ad spend from management fees",
    ],
    idealClients:
      "Clinics, local service providers, real estate businesses, e-commerce stores, and founders scaling customer acquisition.",
    note: "Ad spend / media budget is paid directly to Meta or Google and is not included in the management fee.",
    ctaLabel: "Discuss Performance Ads",
    overviewCtaLabel: "Explore Performance Ads",
    image: "/images/home/service-performance-marketing.jpg",
    imageAlt:
      "Performance marketing strategist reviewing digital ad campaign metrics and planning sheets on a laptop at a sunlit desk",
  },
  {
    number: "05",
    slug: "content-creative",
    title: "Content Writing & Creative",
    seoTitle: "Website Copywriting, SEO Content & Brand Messaging",
    valueProposition:
      "Say what makes your business worth choosing—clearly, naturally, and persuasively.",
    shortExplanation:
      "Website copywriting, SEO articles, social captions, and campaign concepts written in a human voice.",
    packageName: "Content Starter",
    startingPrice: "₹8,000",
    description:
      "Clear brand messaging, website copy, social captions, and creative concepts shaped around real customer objections—written cleanly without hollow jargon or stiff corporate filler.",
    problemSolved:
      "Solves vague messaging and generic copy that leave prospects unsure what you offer or why they should enquire.",
    deliverables: [
      "Up to five social captions or short-form content pieces",
      "One content direction",
      "Platform-ready copy",
      "One revision round",
    ],
    keyBenefits: [
      "Benefit-led messaging tailored to your audience and tone",
      "Structured copy built for both human readers and SEO clarity",
      "Reusable content themes ready for social, web, and video briefs",
    ],
    idealClients:
      "Startups refining positioning, consultants, medical experts, D2C brands, and businesses launching new campaigns.",
    ctaLabel: "Discuss Content & Creative",
    overviewCtaLabel: "Explore Content Writing",
    image: "/images/home/service-creative.jpg?v=3",
    imageAlt:
      "Creative studio production setup with cinema camera, soft lighting, and content planning storyboards",
  },
  {
    number: "06",
    slug: "graphic-design",
    title: "Graphic Design",
    seoTitle: "Marketing Graphics, Social Creatives & Brand Collateral",
    valueProposition:
      "Give every post, banner, and brochure a sharp, unmistakable visual look.",
    shortExplanation:
      "Social media creatives, YouTube thumbnails, campaign banners, and print-ready marketing graphics.",
    packageName: "Graphic Starter",
    startingPrice: "₹5,000",
    description:
      "Clean, on-brand visual design crafted for digital campaigns and everyday business touchpoints—turning your message into scroll-ready social creatives, campaign banners, YouTube thumbnails, and marketing collateral.",
    problemSolved:
      "Fixes mismatched templates and cluttered visuals that weaken how trustworthy your business looks online.",
    deliverables: [
      "Up to five custom marketing creatives or banners",
      "Social feed, thumbnail, or ad visual formatting",
      "Consistent colour and typography alignment",
      "Source or print-ready export formats",
      "Two revision rounds",
    ],
    keyBenefits: [
      "Cohesive brand presentation across ads, social feeds, and print collateral",
      "Clear visual hierarchy designed to make offers easy to read at a glance",
      "Platform-sized exports ready for immediate publishing",
    ],
    idealClients:
      "SMEs, startups, healthcare clinics, creators, e-commerce brands, and businesses running recurring campaigns.",
    note: "Printing and physical production costs are not included unless stated in your proposal.",
    ctaLabel: "Discuss Graphic Design",
    overviewCtaLabel: "Explore Graphic Design",
    image: "/images/home/service-identity.jpg",
    imageAlt:
      "Minimalist sunlit graphic design workspace with layered paper swatches, layouts, ruler, and pencil",
  },
  {
    number: "07",
    slug: "video-editing",
    title: "Professional Video Editing",
    seoTitle: "YouTube Video Editing, Reels & Shorts Post-Production",
    valueProposition:
      "Keep viewers watching with sharp pacing, clean audio, and platform-ready edits.",
    shortExplanation:
      "Long-form YouTube editing, Instagram Reels, and YouTube Shorts with captions, pacing, and polish.",
    packageName: "Video Edit Starter",
    startingPrice: "₹1,500",
    priceSuffix: "per video",
    description:
      "Professional video editing services for YouTube creators, founders, and businesses—turning raw camera recordings into crisp long-form videos, Instagram Reels, and YouTube Shorts with clean pacing, subtitles, and sound balancing.",
    problemSolved:
      "Saves hours of slow post-production while fixing flat pacing, uneven audio, and unpolished raw footage.",
    deliverables: [
      "Editing of one client-provided video",
      "Basic cuts and pacing",
      "Music from an agreed source",
      "Captions or subtitles",
      "One revision round",
      "Export in one agreed format",
    ],
    keyBenefits: [
      "Structured narrative rhythm suited to YouTube and vertical feeds",
      "Crisp readable captions optimised for sound-off mobile viewing",
      "Consistent visual standards across episodes and recurring series",
    ],
    idealClients:
      "YouTube creators, educators, doctors, personal brands, founders, and businesses recording talking-head or studio footage.",
    note: "Price may vary based on video length and editing requirements.",
    ctaLabel: "Discuss Video Editing",
    overviewCtaLabel: "Explore Video Editing",
    image: "/images/home/service-video-editing.jpg",
    imageAlt:
      "Video editor cutting a timeline sequence with studio monitor, keyboard, and headphones in natural light",
  },
  {
    number: "08",
    slug: "ai-videos",
    title: "AI Video Production",
    seoTitle: "AI-Powered Promotional & Explainer Video Creation",
    valueProposition:
      "Bring ambitious visual stories to life faster with guided AI video production.",
    shortExplanation:
      "Concept-led AI-generated promotional clips, explainers, and social reels directed by real creative strategy.",
    packageName: "AI Video Starter",
    startingPrice: "₹3,000",
    priceSuffix: "per video",
    description:
      "AI-assisted video creation for product showcases, medical and educational explainers, and thumb-stopping social reels—combining custom prompt direction, generated scenes, voice pacing, and human post-production finishing.",
    problemSolved:
      "Makes high-concept visual explainers and campaign motion accessible when traditional studio shoots are too slow or costly.",
    deliverables: [
      "Creative concept and prompt direction",
      "One short AI-generated video",
      "Basic editing and finishing",
      "One revision round",
      "Export in one agreed format",
    ],
    keyBenefits: [
      "Human-directed concepts so AI visuals serve your brand story",
      "Visual clarity for complex procedures, products, or abstract ideas",
      "Polished pacing, sound design, and captions ready to publish",
    ],
    idealClients:
      "Healthcare explainers, e-commerce product launches, startups, real estate promos, and creators testing fresh formats.",
    note: "Final scope depends on video length, style, and generation requirements.",
    ctaLabel: "Discuss AI Videos",
    overviewCtaLabel: "Explore AI Videos",
    image: "/images/home/service-ai-videos.jpg",
    imageAlt:
      "Creative director workstation displaying AI video storyboards and visual frames alongside production notes",
  },
];

export const SERVICES_PRICING_NOTE =
  "Prices are starting estimates. Final pricing depends on the project scope and will be confirmed before work begins. Domain, hosting, paid advertising budgets, third-party costs, and premium software are not included unless stated in your proposal.";

export const SERVICES_PAGE_HERO_COPY = {
  eyebrow: "Brands Nerve · Services & Pricing",
  title: "Digital services built to earn attention and trust.",
  subtitle:
    "Website design, SEO, social media, performance marketing, content writing, graphic design, video editing, and AI video production—clearly scoped around your goals and budget.",
} as const;

export const SERVICES_PAGE_APPROACH_COPY = {
  eyebrow: "How We Work",
  headingLead: "Clear steps.",
  headingAccent: "Collaborative work.",
  intro:
    "A transparent workflow designed so you always know what is happening, what it costs, and what comes next.",
  steps: [
    {
      number: "01",
      title: "Understand Your Goals",
      description:
        "Share your business, audience, timeline, and budget. We ask focused questions to identify which work will make the clearest difference.",
    },
    {
      number: "02",
      title: "Confirm Scope & Pricing",
      description:
        "We recommend a starting package or tailored scope—confirming exact deliverables, timelines, and INR pricing before work begins.",
    },
    {
      number: "03",
      title: "Create, Review & Refine",
      description:
        "We build your website, search foundations, content calendar, or video edits and walk through structured review rounds together.",
    },
    {
      number: "04",
      title: "Launch & Keep Building",
      description:
        "You receive finished files, live updates, or ongoing monthly reporting along with practical recommendations for your next step.",
    },
  ] as ApproachStep[],
} as const;

export const SERVICES_PAGE_CTA_COPY = {
  eyebrow: "Have a project in mind?",
  heading: "Let’s find the right place to start.",
  body: "Tell us what you’re hoping to create or improve. We’ll help you choose a service and scope that makes sense for your goals and budget.",
  buttonLabel: "Let’s Discuss Your Project",
} as const;

export interface MarqueeLinkItem {
  label: string;
  href: string;
}

export const MARQUEE_ITEMS: MarqueeLinkItem[] = [
  { label: "Website Design", href: "/work?category=Website+Design#work-showcase" },
  { label: "SEO", href: "/work?category=SEO#work-showcase" },
  {
    label: "Social Media Marketing",
    href: "/work?category=Social+Media+Marketing#work-showcase",
  },
  { label: "Performance Marketing", href: "/services#performance-marketing" },
  {
    label: "Content & Creative",
    href: "/work?category=Content+%26+Creative#work-showcase",
  },
  { label: "Graphic Design", href: "/services#graphic-design" },
  { label: "Video Editing", href: "/work#shorts-reels" },
  { label: "AI Videos", href: "/work#ai-videos" },
];

export const APPROACH_SECTION_COPY = {
  eyebrow: "Our Process",
  headingLead: "From first conversation",
  headingAccent: "to final execution.",
  intro:
    "A practical, four-stage workflow that keeps strategy, creative direction, and execution connected.",
} as const;

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, target audience, current bottlenecks, and commercial goals before suggesting a solution.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "We shape a focused creative, website, search, or content direction built around what makes customers trust and choose you.",
  },
  {
    number: "03",
    title: "Create & Execute",
    description:
      "We design websites, structure on-page SEO, write clear copy, and edit videos and social campaigns so every channel stays aligned.",
  },
  {
    number: "04",
    title: "Optimise & Grow",
    description:
      "Once your work is live, we review performance and highlight practical opportunities to refine messaging, visibility, and output.",
  },
];

export const WHY_COPY = {
  eyebrow: "Why Brands Nerve",
  headingLead: "Creative work with a",
  headingAccent: "reason behind it.",
  paragraphs: [
    "Great businesses lose opportunities online when their digital presence feels pieced together—one tone on their website, another on social media, and no search strategy linking them.",
    "Brands Nerve unites strategy, creativity, and execution under one partner so every webpage, caption, and video edit has a clear role in building trust.",
  ],
  pillars: [
    {
      number: "01",
      title: "Strategy Before Execution",
      description:
        "Understand your business model and buyer mindset before recommending design, content, or campaigns.",
    },
    {
      number: "02",
      title: "Creativity That Connects",
      description:
        "Craft meaningful visuals, words, and videos that communicate your value clearly instead of adding noise.",
    },
    {
      number: "03",
      title: "One Connected Digital Approach",
      description:
        "Keep website design, SEO, social media marketing, content writing, and video production pulling together.",
    },
    {
      number: "04",
      title: "Direct Collaboration",
      description:
        "Clear communication, realistic INR starting estimates, and reliable execution from kick-off to handover.",
    },
  ] as WhyPillar[],
} as const;

export const TESTIMONIALS_COPY = {
  eyebrow: "Client Perspectives",
  headingLead: "Trusted through collaboration.",
  headingAccent: "Remembered through results.",
  subtitle:
    "Verified client testimonials are currently being curated—below are illustrative placeholder cards marked for confirmation before publication.",
  placeholderNotice:
    "Illustrative placeholder slot — awaiting confirmed client quote and sign-off.",
} as const;

// Unverified sample placeholders — mark visibly for replacement until real client quotes are confirmed.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "aarav-mehta",
    number: "01",
    name: "Aarav Mehta [Placeholder]",
    initials: "AM",
    role: "Founder (Sample Slot)",
    company: "Kaveri Craft Co.",
    service: "Website Design",
    quote:
      "Placeholder quote awaiting verified client review: Brands Nerve turned a scattered brief into a calm, clear website our customers immediately understood.",
    verified: false,
  },
  {
    id: "neha-kulkarni",
    number: "02",
    name: "Neha Kulkarni [Placeholder]",
    initials: "NK",
    role: "Co-founder (Sample Slot)",
    company: "Solis Wellness",
    service: "Social Media Marketing",
    quote:
      "Placeholder quote awaiting verified client review: We finally have a steady rhythm on social media without guessing what to post every week.",
    verified: false,
  },
  {
    id: "rohan-deshmukh",
    number: "03",
    name: "Rohan Deshmukh [Placeholder]",
    initials: "RD",
    role: "Managing Partner (Sample Slot)",
    company: "Verve Advisory",
    service: "SEO & Web Structure",
    quote:
      "Placeholder quote awaiting verified client review: They cleaned up our site structure and search foundations with practical recommendations we could actually act on.",
    verified: false,
  },
  {
    id: "ananya-iyer",
    number: "04",
    name: "Ananya Iyer [Placeholder]",
    initials: "AI",
    role: "Creative Lead (Sample Slot)",
    company: "Loom & Clay",
    service: "Content & Video Editing",
    quote:
      "Placeholder quote awaiting verified client review: Every short-form edit and creative piece came back sharp, well-paced, and true to how we want to sound.",
    verified: false,
  },
];

export const HOME_WORK_COPY = {
  eyebrow: "Portfolio Preview",
  headingLead: "Real creative work.",
  headingAccent: "Built with purpose.",
  subtitle:
    "A curated cross-section of live websites, search foundations, long-form YouTube editing, and AI-powered visual explainers built for real brands.",
  ctaLabel: "Explore Full Portfolio",
} as const;

export const WORK_CATEGORIES = [
  "All",
  "Website Design",
  "SEO",
  "Social Media Marketing",
  "Content & Creative",
] as const;

export const WORK_PAGE_COPY = {
  heroEyebrow: "Brands Nerve · Portfolio & Case Showcase",
  heroTitle: "Work that speaks beyond words.",
  heroSubtitle:
    "Explore a selection of websites, SEO foundations, social media creative, long-form YouTube edits, Shorts, and AI-powered visual projects developed for businesses and creators.",
  sectionEyebrow: "Selected Case Studies",
  sectionHeadingLead: "Real creative work.",
  sectionHeadingAccent: "Built with purpose.",
  sectionIntro:
    "Filter by discipline or open any project card to review the client objective, creative approach, deliverables, and live website.",
  reelsEyebrow: "Video Editing · Shorts & Reels",
  reelsHeadingLead: "YouTube Shorts &",
  reelsHeadingAccent: "vertical Reels showcase.",
  reelsIntro:
    "Fast-paced vertical video edits created for healthcare brands, educators, and creators—filter by channel or tap any card to watch directly on YouTube.",
  aiVideosEyebrow: "AI Video Production",
  aiVideosHeadingLead: "Concept-led AI videos",
  aiVideosHeadingAccent: "shaped around your brand.",
  aiVideosIntro:
    "Original AI-assisted explainers and social reels guided by creative prompt direction, clear storytelling, and human editing.",
  youtubeEyebrow: "YouTube · Long-Form Editing",
  youtubeHeadingLead: "YouTube long videos",
  youtubeHeadingAccent: "& channel showcases.",
  youtubeIntro:
    "Long-form YouTube episodes edited for narrative flow, visual clarity, and audience engagement across business, medical, and creator channels.",
  ctaEyebrow: "Ready to collaborate?",
  ctaHeading: "Ready to give your brand a little more nerve?",
  ctaBody:
    "Whether you need a structured business website, cleaner search visibility, social media consistency, or video editing support, let’s plan the right scope.",
  ctaButtonLabel: "Start Your Project",
} as const;

export const WORK_ITEMS: WorkShowcaseItem[] = [
  {
    id: "cure-stone-hospital",
    number: "01",
    client: "Cure Stone Hospital",
    title: "Cure Stone Hospital — Urology website design & on-page SEO",
    categories: ["Website Design", "SEO"],
    scopeLabel: "Website Design & On-Page SEO",
    liveUrl: "https://thecurestone.com/",
    liveDomain: "thecurestone.com",
    summary:
      "Patient-first website architecture and on-page SEO for a specialised urology and laser kidney stone hospital in Gurugram.",
    objective:
      "Create a reassuring, professional digital presence for a specialised healthcare provider so patients can easily understand treatments and book consultations.",
    direction:
      "Organised procedures including RIRS, Mini-PCNL, URSL, and ESWL into calm, scannable service pages with straightforward navigation, mobile accessibility, and location-aligned on-page SEO foundations.",
    deliverables: [
      "Responsive healthcare website design",
      "Treatment-focused page architecture & metadata SEO",
      "Patient consultation & inquiry pathways",
    ],
    image: "/images/work/hero-curestone.png",
    imageAlt:
      "Cure Stone Hospital live website hero banner showcasing laser kidney stone surgery information and appointment CTA",
  },
  {
    id: "bindra-dental-cosmetology",
    number: "02",
    client: "Dr. Bindra Dental & Cosmetology",
    title: "Dr. Bindra Clinic — Dual-speciality dental & skin website and SEO",
    categories: ["Website Design", "SEO"],
    scopeLabel: "Website Design & Ongoing SEO",
    liveUrl: "https://www.bindradentalandcosmetology.in/",
    liveDomain: "bindradentalandcosmetology.in",
    summary:
      "Responsive clinic website and local SEO foundations highlighting dental implants, smile designing, aligners, and cosmetology care in Ambala Cantt.",
    objective:
      "Present two distinct clinical specialities—modern dentistry and facial aesthetics—under one approachable, easy-to-navigate clinic website.",
    direction:
      "Structured individual treatment pages for dental and skin procedures with warm clinical photography, clear local clinic details, and ongoing on-page SEO refinement.",
    deliverables: [
      "Custom responsive clinic website design",
      "Dual dental & cosmetology service navigation",
      "On-page & local search optimisation updates",
    ],
    image: "/images/work/hero-bindra.png",
    imageAlt:
      "Dr. Bindra Dental Care Centre and Cosmetology live website hero section reading Where every smile is designed with care",
  },
  {
    id: "subchond",
    number: "03",
    client: "Subchond",
    title: "Subchond — Orthopedic joint-preservation platform & SEO",
    categories: ["Website Design", "SEO"],
    scopeLabel: "Website Design & Technical SEO",
    liveUrl: "https://subchond.com/",
    liveDomain: "subchond.com",
    summary:
      "Educational medical platform and search structure explaining subchondral joint-preservation care led by orthopedic specialist Dr. Manu Bora.",
    objective:
      "Communicate specialised orthopedic joint-preservation treatments clearly to patients researching alternatives around knee osteoarthritis and cartilage care.",
    direction:
      "Designed condition and procedure pages in plain, reassuring language backed by structured headings, responsive mobile reading layouts, and clean on-page SEO.",
    deliverables: [
      "Custom orthopedic platform website design",
      "Condition & procedure educational page layout",
      "Structured on-page & technical SEO setup",
    ],
    image: "/images/work/hero-subchond.png",
    imageAlt:
      "Subchond live website hero section reading Preserving your own knee for longer",
  },
  {
    id: "solis-wellness-social",
    number: "04",
    client: "Multi-Channel Social Showcase",
    title: "Multi-platform social media campaigns & visual branding",
    categories: ["Social Media Marketing"],
    scopeLabel: "Social Media Marketing & Management",
    summary:
      "Platform-tailored feed designs, carousels, and visual branding crafted for consistent recognition across Instagram, YouTube, LinkedIn, and Facebook.",
    objective:
      "Replace inconsistent ad-hoc posts with a unified social visual system that feels unmistakably consistent across every channel.",
    direction:
      "Developed repeatable carousel templates, channel-specific aspect-ratio layouts, and monthly thematic calendars linking brand messaging directly to audience questions.",
    deliverables: [
      "Platform-tailored feed posts & story visuals",
      "Monthly content calendar & theme planning",
      "Captions, scheduling & monthly performance summary",
    ],
    image: "/images/work/work-social-logos.jpg",
    imageAlt:
      "Creative workstation showing coordinated multi-platform social media campaign visuals for Instagram, YouTube, LinkedIn, and Facebook",
  },
  {
    id: "loom-clay-creative",
    number: "05",
    client: "Content Planning & Creative Systems",
    title: "Editorial content calendars, hooks & production roadmaps",
    categories: ["Content & Creative"],
    scopeLabel: "Content Writing & Creative Direction",
    summary:
      "Structured monthly content systems translating business priorities into shoot briefs, hook angles, and platform-ready copy.",
    objective:
      "Turn scattered marketing ideas into a practical, repeatable monthly roadmap before design or video production begins.",
    direction:
      "Mapped weekly educational, authority, and conversion pillars alongside concise creative briefs, captions, and shoot checklists so teams publish smoothly on schedule.",
    deliverables: [
      "Monthly content calendar & weekly themes",
      "Post hooks, briefs & platform-ready copywriting",
      "Visual direction notes & shoot preparation checklists",
    ],
    image: "/images/work/work-content-planning.jpg",
    imageAlt:
      "Studio planning desk displaying structured monthly content calendars, campaign notes, and creative topic cards",
  },
];

export const VIDEO_REELS_ITEMS: VideoReelItem[] = [
  {
    id: "short-curestone-water-timing",
    number: "01",
    title:
      "Drink Water at THIS Exact Time to Flush Kidney Stones (Animation Explained)",
    channel: "Cure Stone",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/5XnT2iwGyYE?si=5cU8Sde9vB2q__gv",
  },
  {
    id: "short-curestone-8mm",
    number: "02",
    title: "8mm kidney stone treatment #urology",
    channel: "Cure Stone",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/KT95e6av_qo?si=UMPIzT216ZD3h7_8",
  },
  {
    id: "short-deepak-tough-times",
    number: "03",
    title: "बुरा वक्त चल रहा है? तो ये कहानी आपकी सोच बदल देगी !",
    channel: "Deepak Bajaj",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/XJecIeEEqYA?si=VgPe5T2G3OFdWWjP",
  },
  {
    id: "short-deepak-7-businesses",
    number: "04",
    title: "2027 में ये 7 Businesses सबसे ज़्यादा Grow करेंगे!",
    channel: "Deepak Bajaj",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/KNSlrfroduI?si=jBklau_ivcrKqxOv",
  },
  {
    id: "short-deepak-keep-happy",
    number: "05",
    title: "You are destroying yourself to keep others happy",
    channel: "Deepak Bajaj",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/QjSDD-YuUQU?si=dlXPYt_0Z7zuEZ93",
  },
  {
    id: "short-astro-kark-dec",
    number: "06",
    title:
      "Kark Rashi walon, December 2026 aapke liye kya naya lekar aa raha hai?",
    channel: "Astro Arun Pandit",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/W-BInBlgwvI?si=GY8e06kSyQVh6hoK",
  },
  {
    id: "short-astro-singh-ketu",
    number: "07",
    title: "अनचाहे खर्चों पर लगेगी लगाम! सिंह लग्न पर केतु का असर",
    channel: "Astro Arun Pandit",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/vvPlEChiZsI?si=7xn7RcoViKsp3UAs",
  },
  {
    id: "short-ivf-lab-icsi",
    number: "08",
    title: "Inside the IVF Lab: ICSI, Day 3 & Day 5 Blastocyst Grading",
    channel: "Cure Infertility",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/I6i7AHEbEhg?si=Z4ljrY_Twgar7e8O",
  },
  {
    id: "short-ivf-fibroids",
    number: "09",
    title: "कौन से Fibroids Pregnancy में बाधा डालते है?",
    channel: "Cure Infertility",
    platform: "YouTube Shorts",
    youtubeUrl: "https://youtube.com/shorts/0_wnPqhBE80?si=TkiCGze0TYczVccR",
  },
];

export const AI_VIDEO_ITEMS: AiVideoItem[] = [
  {
    id: "ai-curestone-vuj",
    number: "01",
    title: "How Vuj stones are removed #urology",
    channel: "Cure Stone",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/8YkvvUcFqAM?si=IEM0gCQ-3e0D63Vw",
  },
  {
    id: "ai-curestone-bladder",
    number: "02",
    title: "Urinary Bladder stone कैसे निकलेंगे",
    channel: "Cure Stone",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/12a9zq9zPoo?si=AbCCHM87zeebAiah",
  },
  {
    id: "ai-curestone-pyonephrosis",
    number: "03",
    title: "What is pyonephrosis how it is treated #urology",
    channel: "Cure Stone",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/mZqoXyhe70A?si=DsiXpOWimUUfUMv3",
  },
  {
    id: "ai-curestone-pain",
    number: "04",
    title: "How to tell kidney stones location based on pain",
    channel: "Cure Stone",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/muxdp5o2Bnk?si=UkytABFb6FppBTtW",
  },
  {
    id: "ai-ivf-sneezing",
    number: "05",
    title: "Can Sneezing or Coughing Dislodge an Embryo After IVF Transfer?",
    channel: "Cure Infertility",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/yQjmAGjOp4I?si=IxnBqcjPNQNUGzGa",
  },
  {
    id: "ai-ivf-day5",
    number: "06",
    title:
      "कुछ Embryo Day 5 तक क्यों नहीं पहुँच पाते? | Embryo Growth Arrest",
    channel: "Cure Infertility",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/UNApbtXrYEU?si=bd45E_uANRqCVo4m",
  },
  {
    id: "ai-ivf-natural-cycle",
    number: "07",
    title: "बिना Injection के IVF कैसे होता है? | Natural Cycle IVF Explained",
    channel: "Cure Infertility",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/jyeo0OVUl9U?si=sTByq0IFMcFaxnr_",
  },
  {
    id: "ai-ivf-pcos-ohss",
    number: "08",
    title:
      "PCOS और IVF: इतने सारे Follicles क्यों बनते हैं? | OHSS Explained 3D",
    channel: "Cure Infertility",
    platform: "YouTube Shorts",
    url: "https://youtube.com/shorts/o5DAL3uBFzA?si=lcl_91YFyGAAe8ZM",
  },
  {
    id: "ai-ig-voice-of-people",
    number: "09",
    title: "हर सवाल की एक आवाज़ होती है — AI Social Awareness Reel",
    channel: "Instagram (@srkwithai)",
    platform: "Instagram Reels",
    url: "https://www.instagram.com/reel/DeZczNAJhet/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    fallbackImage: "/images/work/work-ai.jpg",
  },
  {
    id: "ai-ig-jantar-mantar",
    number: "10",
    title: "AI Comedy Crossover — Jantar Mantar Viral Concept",
    channel: "Instagram (@srkwithai)",
    platform: "Instagram Reels",
    url: "https://www.instagram.com/reel/DeTjk6upL0A/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    fallbackImage: "/images/home/service-ai-videos.jpg",
  },
  {
    id: "ai-ig-gandhi-jayanti",
    number: "11",
    title: "Gandhi Jayanti Tribute — AI-Generated Visual Story",
    channel: "Instagram (@srkwithai)",
    platform: "Instagram Reels",
    url: "https://www.instagram.com/reel/Dd-8WxwJHyh/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    fallbackImage: "/images/banner/hero-3d-gold.jpg",
  },
  {
    id: "ai-ig-filmmaking",
    number: "12",
    title: "AI Filmmaking Showcase — Storytelling, Prompts & AI Tools",
    channel: "Instagram (@srkwithai)",
    platform: "Instagram Reels",
    url: "https://www.instagram.com/reel/DeUS6_Tpm6k/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    fallbackImage: "/images/work/work-video.jpg",
  },
];

export const YOUTUBE_VIDEOS: YouTubeShowcaseItem[] = [
  {
    id: "yt-deepak-wealth-2026",
    title: "2026 में अमीर बनने का Roadmap! 7 Money Skills to Build Wealth",
    channel: "Deepak Bajaj",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/DkIjU4zXH2Q?si=rcyB1X9ORd_EsFMh",
  },
  {
    id: "yt-deepak-trust-rule",
    title: "Freelancers और salespeople के लिए trust का golden rule",
    channel: "Deepak Bajaj",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/zN9IJmYmHaU?si=v6VZahtmwp8-H0vC",
  },
  {
    id: "yt-curestone-pass-fast",
    title:
      "How to Pass Kidney Stone Fast? | Beer, पत्थरचट्टा या दवाई? Pass vs Fail सच!",
    channel: "Cure Stone",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/Rpr_Tw2TuZs?si=MqVJ22gy5v9iZf5f",
  },
  {
    id: "yt-curestone-diet-truth",
    title:
      "Kidney Stone Diet Truth: क्या पानी, दूध और बियर पीने से पथरी निकलती है?",
    channel: "Cure Stone",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/CNsQbl10lN4?si=Pa7nOlKvClWsMJUq",
  },
  {
    id: "yt-curestone-beer-truth",
    title:
      "क्या Beer से पथरी निकलती है? | Truth About Kidney Stones by Dr. Deepanshu Gupta",
    channel: "Cure Stone",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/MMwNisXbz0I?si=VOq7GKwCUySTAVqN",
  },
  {
    id: "yt-cure-infertility-ivf",
    title:
      "IVF Embryo Transfer के बाद 14 दिन कैसे होते हैं? | Symptoms & Precautions",
    channel: "Cure Infertility",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/yJONw4bEcNw?si=tDWB_4ICHuYIs_Gl",
  },
  {
    id: "yt-astro-arun-2027",
    title:
      "2027 Yearly Horoscope: Mesh, Vrishabh, Mithun Aur Kark Rashi Ka Poora Bhavishya!",
    channel: "Astro Arun Pandit",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/CYjlF62ejU0?si=WxMl19Ywu76PSo3V",
  },
  {
    id: "yt-astro-arun-jupiter",
    title:
      "Jupiter Transit in Cancer 2025 | जानें सभी 12 राशियों पर प्रभाव और Remedies",
    channel: "Astro Arun Pandit",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/22yOPXEL6rQ?si=eOhYIjaAnIyzeCuA",
  },
];

export interface AboutPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface AboutPartnerStep {
  number: string;
  title: string;
  description: string;
}

export const ABOUT_PAGE_COPY = {
  heroEyebrow: "Brands Nerve · About the Agency",
  heroTitle: "Creative Thinking. Strategic Execution. Digital Growth.",
  heroSubtitle:
    "An independent creative digital growth agency helping businesses communicate better, build stronger online identities, and connect with the right audience.",
  missionEyebrow: "Our Story",
  missionHeadingLead: "Built to close the gap between",
  missionHeadingAccent: "business quality and online presence.",
  missionParagraphs: [
    "Many capable businesses face the same quiet frustration online: their website and digital channels do not reflect the true quality of their work.",
    "When messaging, social feeds, search pages, and videos come from separate hands without a unified plan, brand communication loses consistency and prospects struggle to see why they should choose you.",
    "Brands Nerve exists to connect strategy, design, search optimisation, content creation, and video production into one coherent digital system.",
  ],
  studioEyebrow: "Our Philosophy",
  studioHeadingLead: "Good marketing starts",
  studioHeadingAccent: "with understanding.",
  storyParagraphs: [
    "Effective digital work begins by understanding the customer—what they look for, what makes them hesitate, and what builds genuine confidence in a business.",
    "Rather than chasing surface trends or isolated tactics, we build consistent digital experiences across websites, search engines, social channels, and video formats—grounded in quality execution and real business objectives.",
    "Every decision we make—from headline structure to video pacing—is guided by whether it makes your brand clearer, more credible, and easier to do business with.",
  ],
  principlesHeading: "Our Values",
  principles: [
    {
      number: "01",
      title: "Clarity Over Complexity",
      description:
        "Clear language, intuitive site structure, and focused creative always beat cluttered layouts and unnecessary jargon.",
    },
    {
      number: "02",
      title: "Creativity With Purpose",
      description:
        "Every design, content calendar, and AI or edited video exists to express your value clearly and engage the right audience.",
    },
    {
      number: "03",
      title: "Quality in Every Detail",
      description:
        "From mobile spacing and metadata to caption readability and audio polish, craft shows up in the details people notice.",
    },
    {
      number: "04",
      title: "Collaboration and Transparency",
      description:
        "Honest recommendations, agreed INR scopes upfront, structured review points, and responsive communication throughout.",
    },
  ] as AboutPrinciple[],
  focusEyebrow: "What We Bring Together",
  focusItems: [
    {
      title: "Websites & Search Foundations",
      detail:
        "Responsive website design paired with clean architecture, metadata, and customer-focused SEO.",
    },
    {
      title: "Social Media & Content Creation",
      detail:
        "Planned monthly calendars, branded visual assets, website copy, and human editorial voice.",
    },
    {
      title: "Video Editing & AI Production",
      detail:
        "Long-form YouTube editing, crisp Shorts and Reels, and concept-led AI promotional videos.",
    },
  ],
  partnerEyebrow: "How Collaboration Works",
  partnerHeadingLead: "Structured execution,",
  partnerHeadingAccent: "personal accountability.",
  partnerIntro:
    "Whether we are launching a focused website or managing monthly content and video deliverables, you work directly with a team focused on practical progress.",
  partnerSteps: [
    {
      number: "01",
      title: "Audit & Context",
      description:
        "We review your existing website, search structure, and content channels so recommendations match your real starting point.",
    },
    {
      number: "02",
      title: "Clear Roadmap & Scope",
      description:
        "You receive a straightforward breakdown of deliverables, timelines, and INR starting estimates before production begins.",
    },
    {
      number: "03",
      title: "Connected Production",
      description:
        "Web design, SEO updates, copywriting, and video post-production move forward in alignment with clear milestone check-ins.",
    },
    {
      number: "04",
      title: "Launch & Ongoing Refinement",
      description:
        "From one-time launches to monthly social, SEO, and video support, everything stays documented, organised, and easy to grow.",
    },
  ] as AboutPartnerStep[],
  serveHeading: "Who we work with",
  serveGroups: [
    "Small and medium-sized businesses building lasting credibility",
    "Startups & entrepreneurs launching fresh digital products",
    "Healthcare organisations, clinics & medical specialists",
    "Real estate businesses, consultants & service firms",
    "E-commerce & lifestyle brands shaping audience trust",
    "Personal brands, founders & YouTube creators",
  ],
  ctaEyebrow: "Work With Brands Nerve",
  ctaHeading: "Let’s build something meaningful together.",
  ctaBody:
    "Share where your website, search presence, or content channels stand today—we’ll recommend a practical scope built around your goals.",
  ctaButtonLabel: "Let’s Discuss Your Project",
  ctaSmallLine:
    "Focused digital launches or ongoing creative growth partnerships.",
} as const;

export const FAQ_SECTION_COPY = {
  eyebrow: "Frequently Asked Questions",
  headingLead: "Clear answers before",
  headingAccent: "we start working together.",
  intro:
    "Everything you may want to know about Brands Nerve’s services, process, timelines, and transparent INR starting estimates.",
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-services",
    question: "What services does Brands Nerve provide?",
    answer:
      "Brands Nerve provides eight core creative and digital growth services: Website Design & Development, Search Engine Optimisation (SEO), Social Media Marketing & Management, Performance Marketing (Meta & Google Ads), Content Writing & Creative, Graphic Design, Professional Video Editing, and AI Video Production.",
  },
  {
    id: "faq-clients",
    question: "Does Brands Nerve work with startups and small businesses?",
    answer:
      "Yes. Alongside healthcare clinics, doctors, real estate companies, e-commerce brands, consultants, and YouTube creators, we regularly partner with startups and small-to-medium businesses looking to establish a stronger, more consistent online presence.",
  },
  {
    id: "faq-websites",
    question: "Do you design custom business websites?",
    answer:
      "Yes. Our Website Design & Development service creates custom, mobile-responsive websites (up to five pages in the Website Essentials package) featuring clear navigation, contact forms, social links, basic on-page SEO setup, and two revision rounds.",
  },
  {
    id: "faq-seo",
    question: "How does your SEO service work?",
    answer:
      "Our SEO Foundation service begins with a website and keyword review, followed by practical on-page SEO recommendations, page title and meta description updates, basic technical SEO checks, and a clear monthly progress summary. We focus on solid search foundations rather than promising guaranteed Google rankings.",
  },
  {
    id: "faq-social-accounts",
    question: "Do you manage Instagram and Facebook accounts?",
    answer:
      "Yes. Through our Social Media Marketing & Management service, we handle monthly content calendars, branded creative post design, caption writing, basic scheduling, and monthly summaries—helping businesses stay consistent across Instagram, Facebook, and related social feeds.",
  },
  {
    id: "faq-social-content",
    question: "Do you create content for social media?",
    answer:
      "Yes. Both our Social Starter monthly package (up to eight posts and creative assets per month) and our Content Starter service (up to five social captions or short-form pieces with one content direction) provide tailored, platform-ready social content.",
  },
  {
    id: "faq-youtube-editing",
    question: "Do you offer YouTube video editing?",
    answer:
      "Yes. We edit both long-form YouTube videos and vertical YouTube Shorts or Instagram Reels—handling pacing, cuts, subtitles and captions, music from an agreed source, one revision round, and final export starting at ₹1,500 per video.",
  },
  {
    id: "faq-ai-videos",
    question: "Can you create AI-generated promotional videos?",
    answer:
      "Yes. Our AI Video Production service combines human creative direction and structured prompting with AI scene generation and post-edit finishing to produce promotional clips, explainers, and short reels starting at ₹3,000 per video.",
  },
  {
    id: "faq-graphic-design",
    question: "What does your Graphic Design service include?",
    answer:
      "Our Graphic Starter package starts at ₹5,000 per project and covers up to five custom marketing creatives—such as social media visuals, campaign banners, YouTube thumbnails, or promotional collateral—aligned with your brand typography and colours across two revision rounds.",
  },
  {
    id: "faq-performance-marketing",
    question: "Do you manage paid ads through Performance Marketing?",
    answer:
      "Yes. Our Performance Starter service starts at ₹12,000 per month and includes Meta and Google Ads campaign setup, audience structuring, ad copy variations, conversion tracking verification, ongoing optimisation, and monthly reporting. Paid ad spend is paid directly to Meta or Google.",
  },
  {
    id: "faq-pricing",
    question: "How much do Brands Nerve services cost?",
    answer:
      "Starting estimates are Website Design from ₹25,000, SEO from ₹10,000 per month, Social Media Marketing from ₹12,000 per month, Performance Marketing from ₹12,000 per month (ad spend excluded), Content & Creative from ₹8,000, Graphic Design from ₹5,000, Video Editing from ₹1,500 per video, and AI Videos from ₹3,000 per video. Final pricing depends on project scope and is confirmed before work begins.",
  },
  {
    id: "faq-start",
    question: "How can I start a project with Brands Nerve?",
    answer:
      "Use the project inquiry form on our Contact page to share your name, business email, desired service, optional budget range, and project details. We review your goals and get back to you to discuss the best starting scope.",
  },
];

export const CONTACT_COPY = {
  eyebrow: "Start a Conversation",
  heading: "Let’s talk about your next big idea.",
  headingLead: "Let’s talk about your",
  headingAccent: "next big idea.",
  body: "Have a project in mind? Whether you need a new website, stronger search visibility, social media management, or creative video production, we’d love to understand your goals and explore how we can help.",
  buttonLabel: "Let’s Discuss Your Project",
  smallLine:
    "Clear scopes, transparent INR estimates, and work tailored to your business.",
  pillars: [
    {
      number: "01",
      text: "Clear strategic guidance from our first conversation",
    },
    {
      number: "02",
      text: "Focused project launches or monthly digital retainers",
    },
    {
      number: "03",
      text: "Confirmed deliverables and pricing before work begins",
    },
  ],
  privacyNote:
    "Your details stay strictly confidential and are used only to review your brief and reply to your inquiry—never sold, shared, or added to automated mailing lists.",
} as const;

export const HOME_FINAL_CTA_COPY = {
  eyebrow: "Start Your Project",
  heading: "Ready to give your brand a little more nerve?",
  body: "Whether you’re building a new digital presence or looking to improve what already exists, let’s find the right strategy for your business.",
  buttonLabel: "Start Your Project",
  smallLine: "Clear thinking. Distinctive creative. Digital built to move you forward.",
} as const;

export const FOOTER_COPY = {
  description:
    "Brands Nerve is a creative digital growth agency helping businesses build clearer brands and stronger digital experiences through website design, SEO, social media marketing, performance marketing, content writing, graphic design, video editing, and AI video production.",
} as const;
