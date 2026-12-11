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

export interface MarqueeLinkItem {
  label: string;
  href: string;
}

export const MARQUEE_ITEMS: MarqueeLinkItem[] = [
  { label: "Website Design", href: "/work?category=Website+Design#work-showcase" },
  { label: "SEO", href: "/work?category=SEO#work-showcase" },
  { label: "Social Media Marketing", href: "/work?category=Social+Media+Marketing#work-showcase" },
  { label: "Content & Creative", href: "/work?category=Content+%26+Creative#work-showcase" },
  { label: "Video Editing", href: "/work#shorts-reels" },
  { label: "AI Videos", href: "/work#ai-videos" },
];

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

export const WORK_CATEGORIES = [
  "All",
  "Website Design",
  "SEO",
  "Social Media Marketing",
  "Content & Creative",
] as const;

export const WORK_PAGE_COPY = {
  heroEyebrow: "Brand Nerve · Portfolio & Showcase",
  heroTitle: "Selected work built with clear intent.",
  heroSubtitle:
    "Explore live websites, SEO foundations, social media campaigns, content planning, short-form reels, and AI videos crafted for growing brands.",
  sectionEyebrow: "Our Work",
  sectionHeadingLead: "Websites, SEO & campaigns",
  sectionHeadingAccent: "crafted to stand out.",
  sectionIntro:
    "Filter by capability or open any card to review the creative direction, deliverables, and live website links.",
  reelsEyebrow: "Video Editing · Shorts & Reels",
  reelsHeadingLead: "YouTube Shorts &",
  reelsHeadingAccent: "vertical Reels showcase.",
  reelsIntro:
    "Scroll-stopping vertical edits produced for client channels—filter by creator or tap any Short to watch directly on YouTube.",
  aiVideosEyebrow: "AI Videos",
  aiVideosHeadingLead: "Concept-led AI videos",
  aiVideosHeadingAccent: "shaped around your brand.",
  aiVideosIntro:
    "Original AI-assisted motion pieces guided by structured visual prompts, pacing edits, and brand finishing.",
  youtubeEyebrow: "YouTube · Long-Form Videos",
  youtubeHeadingLead: "YouTube long videos",
  youtubeHeadingAccent: "& channel showcases.",
  youtubeIntro:
    "Browse long-form YouTube edits produced across business, healthcare, and creator channels—click any thumbnail to watch directly on YouTube.",
  ctaEyebrow: "Have a project in mind?",
  ctaHeading: "Ready to build something worth showcasing?",
  ctaBody:
    "Tell us what you’re planning—from a focused website launch to ongoing social, reels, or AI video creative—and we’ll shape the right scope with you.",
  ctaButtonLabel: "Start a conversation",
} as const;

export const WORK_ITEMS: WorkShowcaseItem[] = [
  {
    id: "cure-stone-hospital",
    number: "01",
    client: "Cure Stone Hospital",
    title: "Urology & kidney stone hospital website and search SEO",
    categories: ["Website Design", "SEO"],
    scopeLabel: "Website Design & SEO",
    liveUrl: "https://thecurestone.com/",
    liveDomain: "thecurestone.com",
    summary:
      "Designed a patient-friendly medical website for Cure Stone Hospital in Gurugram showcasing laser kidney stone procedures, specialist credentials, and clear appointment contact pathways, backed by structured on-page SEO.",
    direction:
      "Organised treatments like RIRS, Mini-PCNL, URSL, and ESWL into calm, easy-to-scan service pages with clean hierarchy, fast mobile navigation, and location-focused SEO foundations.",
    deliverables: [
      "Responsive healthcare website design",
      "Treatment-focused page & metadata SEO",
      "Patient consultation & inquiry flow",
    ],
    image: "/images/work/hero-curestone.png",
    imageAlt:
      "Cure Stone Hospital live website hero section showing the Welcome to Cure Stone laser kidney stone surgery banner",
  },
  {
    id: "bindra-dental-cosmetology",
    number: "02",
    client: "Dr. Bindra Dental & Cosmetology",
    title: "Multi-speciality dental & skin clinic website with ongoing SEO",
    categories: ["Website Design", "SEO"],
    scopeLabel: "Website Design & SEO",
    liveUrl: "https://www.bindradentalandcosmetology.in/",
    liveDomain: "bindradentalandcosmetology.in",
    summary:
      "Built the digital presence for Dr. Bindra Dental Care Centre & Cosmetology in Ambala Cantt—highlighting dental implants, smile designing, aligners, and facial aesthetics alongside ongoing search visibility work.",
    direction:
      "Balanced warm, approachable clinical presentation for both dental and cosmetology treatments with structured treatment pages, local clinic details, and clear on-page SEO updates.",
    deliverables: [
      "Custom clinic website design & mobile layout",
      "Dual dental & skin treatment architecture",
      "Local & on-page SEO optimization",
    ],
    image: "/images/work/hero-bindra.png",
    imageAlt:
      "Dr. Bindra Dental Care Centre and Cosmetology live website hero section showing Where every smile is designed with care",
  },
  {
    id: "subchond",
    number: "03",
    client: "Subchond",
    title: "Orthopedic joint-preservation platform design & SEO",
    categories: ["Website Design", "SEO"],
    scopeLabel: "Website Design & SEO",
    liveUrl: "https://subchond.com/",
    liveDomain: "subchond.com",
    summary:
      "Designed and structured the Subchond medical platform led by orthopedic and sports medicine specialist Dr. Manu Bora, explaining subchondral joint-preservation procedures clearly while building strong search foundations.",
    direction:
      "Created educational treatment pages around knee osteoarthritis, subchondral injections, and arthroscopic care with clean medical readability and condition-specific SEO structure.",
    deliverables: [
      "Custom orthopedic platform website design",
      "Procedure & condition content structure",
      "Ongoing on-page & technical SEO setup",
    ],
    image: "/images/work/hero-subchond.png",
    imageAlt:
      "Subchond live website hero section showing Preserving your own knee for longer orthopedic joint preservation banner",
  },
  {
    id: "solis-wellness-social",
    number: "04",
    client: "Multi-Platform Social",
    title: "Social media visuals across Instagram, YouTube, LinkedIn & Facebook",
    categories: ["Social Media Marketing"],
    scopeLabel: "Monthly Social System",
    summary:
      "Consistent campaign graphics, carousel layouts, and multi-channel visual branding designed to stay unmistakable across every social feed.",
    direction:
      "Built platform-adapted assets for Instagram, YouTube, LinkedIn, and Facebook—combining clean grid pacing, recognisable channel branding, and scheduled monthly themes.",
    deliverables: [
      "Platform-tailored feed & story visuals",
      "Monthly content calendar & themes",
      "Captions, scheduling & performance review",
    ],
    image: "/images/work/work-social-logos.jpg",
    imageAlt:
      "Sunlit marketing studio workspace displaying multi-platform social media grid campaigns alongside Instagram, YouTube, LinkedIn, and Facebook icons",
  },
  {
    id: "loom-clay-creative",
    number: "05",
    client: "Editorial Planning",
    title: "Structured content planning, calendars & creative direction",
    categories: ["Content & Creative"],
    scopeLabel: "Content Planning & Copy",
    summary:
      "Turning scattered ideas into an organised monthly content roadmap—mapping topics, visual briefs, shoot lists, and platform-ready captions ahead of production.",
    direction:
      "Mapped weekly content pillars, hook angles, and shot lists on a visual planning board so every post, reel, and campaign asset launches on schedule.",
    deliverables: [
      "Monthly content calendar & weekly pillars",
      "Post briefs, hooks & platform-ready copy",
      "Visual moodboards & shoot checklists",
    ],
    image: "/images/work/work-content-planning.jpg",
    imageAlt:
      "Overhead studio planning table showing a monthly content calendar spread, handwritten campaign notes, topic cards, and swatches",
  },
];

export const VIDEO_REELS_ITEMS: VideoReelItem[] = [
  {
    id: "short-curestone-water-timing",
    number: "01",
    title: "Drink Water at THIS Exact Time to Flush Kidney Stones (Animation Explained)",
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
    title: "Kark Rashi walon, December 2026 aapke liye kya naya lekar aa raha hai?",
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
    title: "कुछ Embryo Day 5 तक क्यों नहीं पहुँच पाते? | Embryo Growth Arrest",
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
    title: "PCOS और IVF: इतने सारे Follicles क्यों बनते हैं? | OHSS Explained 3D",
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
    title: "How to Pass Kidney Stone Fast? | Beer, पत्थरचट्टा या दवाई? Pass vs Fail सच!",
    channel: "Cure Stone",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/Rpr_Tw2TuZs?si=MqVJ22gy5v9iZf5f",
  },
  {
    id: "yt-curestone-diet-truth",
    title: "Kidney Stone Diet Truth: क्या पानी, दूध और बियर पीने से पथरी निकलती है?",
    channel: "Cure Stone",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/CNsQbl10lN4?si=Pa7nOlKvClWsMJUq",
  },
  {
    id: "yt-curestone-beer-truth",
    title: "क्या Beer से पथरी निकलती है? | Truth About Kidney Stones by Dr. Deepanshu Gupta",
    channel: "Cure Stone",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/MMwNisXbz0I?si=VOq7GKwCUySTAVqN",
  },
  {
    id: "yt-cure-infertility-ivf",
    title: "IVF Embryo Transfer के बाद 14 दिन कैसे होते हैं? | Symptoms & Precautions",
    channel: "Cure Infertility",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/yJONw4bEcNw?si=tDWB_4ICHuYIs_Gl",
  },
  {
    id: "yt-astro-arun-2027",
    title: "2027 Yearly Horoscope: Mesh, Vrishabh, Mithun Aur Kark Rashi Ka Poora Bhavishya!",
    channel: "Astro Arun Pandit",
    category: "Long Video",
    youtubeUrl: "https://youtu.be/CYjlF62ejU0?si=WxMl19Ywu76PSo3V",
  },
  {
    id: "yt-astro-arun-jupiter",
    title: "Jupiter Transit in Cancer 2025 | जानें सभी 12 राशियों पर प्रभाव और Remedies",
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
  heroEyebrow: "Brand Nerve · About the Studio",
  heroSubtitle:
    "An independent digital creative studio helping businesses communicate clearly across websites, search, social media, and video.",
  missionEyebrow: "Our Background",
  missionHeadingLead: "Built for businesses that care",
  missionHeadingAccent: "how they show up online.",
  missionParagraphs: [
    "Brand Nerve started with a simple observation: great doctors, founders, and local businesses often lose potential customers online—not because their work lacks quality, but because their digital presence feels rushed or fragmented.",
    "We built Brand Nerve to replace noisy agency jargon with calm, thoughtful execution. Every website structure, search update, content calendar, and short-form video edit is crafted around making your business easier to understand and trust.",
  ],
  studioEyebrow: "Studio Philosophy",
  studioHeadingLead: "Built to bring clarity and craft",
  studioHeadingAccent: "to every digital touchpoint.",
  storyParagraphs: [
    "Many growing businesses end up juggling separate vendors for their website, search structure, social media, and video production—leaving their online presence feeling disconnected.",
    "Brand Nerve brings those disciplines under one roof. Whether we are designing a clear medical or service website, organising on-page SEO foundations, planning monthly social calendars, or editing Reels, YouTube videos, and AI motion concepts, everything starts by understanding your business and audience first.",
    "Instead of buzzwords or one-size-fits-all templates, we stay grounded in direct collaboration, honest scope, and creative work built to represent your brand cleanly wherever people find you.",
  ],
  principlesHeading: "What guides every project",
  principles: [
    {
      number: "01",
      title: "Clarity before decoration",
      description:
        "Design, copy, and edits exist to make your business easier to understand and trust—not to clutter the page.",
    },
    {
      number: "02",
      title: "Connected channels",
      description:
        "Your website, SEO structure, social feed, and video creative work best when they speak the same visual and verbal language.",
    },
    {
      number: "03",
      title: "Scoped around real goals",
      description:
        "From a focused 3-to-5 page website launch to monthly social and short-form video edits, scope and pricing are agreed upfront.",
    },
    {
      number: "04",
      title: "Direct collaboration",
      description:
        "Clear milestones, thoughtful review rounds, and practical next steps from kick-off conversation through launch and beyond.",
    },
  ] as AboutPrinciple[],
  focusEyebrow: "What We Bring Together",
  focusItems: [
    {
      title: "Websites & SEO",
      detail: "Responsive builds paired with clean page structure, metadata, and search-ready foundations.",
    },
    {
      title: "Social Media & Content Planning",
      detail: "Consistent monthly calendars, editorial posts, and platform-ready copy across channels.",
    },
    {
      title: "Video Editing, Shorts & AI Videos",
      detail: "Paced long-form YouTube edits, vertical Shorts/Reels, and concept-led AI motion pieces.",
    },
  ],
  partnerEyebrow: "Working Together",
  partnerHeadingLead: "Structured execution,",
  partnerHeadingAccent: "personal accountability.",
  partnerIntro:
    "Every engagement follows a practical rhythm designed around clarity, speed of feedback, and real-world usefulness.",
  partnerSteps: [
    {
      number: "01",
      title: "Audit & Context",
      description:
        "We review your existing website, search footprint, and content channels so recommendations come from your actual starting point.",
    },
    {
      number: "02",
      title: "Practical Roadmap",
      description:
        "You receive a clear breakdown of deliverables, timelines, and INR starting estimates before production begins.",
    },
    {
      number: "03",
      title: "Focused Production",
      description:
        "Design, SEO updates, written copy, and video cuts move forward together with scheduled check-ins at key milestones.",
    },
    {
      number: "04",
      title: "Handover & Continuity",
      description:
        "Whether concluding a one-time website build or running monthly social and video retainers, everything stays organised and easy to maintain.",
    },
  ] as AboutPartnerStep[],
  serveHeading: "Who we partner with",
  serveGroups: [
    "Healthcare clinics & medical specialists",
    "Service firms & independent consultancies",
    "Consumer & lifestyle brands building online trust",
    "Educators, founders & YouTube creators",
  ],
  ctaEyebrow: "Work With Brand Nerve",
  ctaHeading: "Looking for a steady digital partner?",
  ctaBody:
    "Share where your website, search visibility, or content stand today—we’ll suggest a practical starting point with clear deliverables.",
  ctaButtonLabel: "Discuss your project",
  ctaSmallLine: "Focused project launches or ongoing monthly creative support.",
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
