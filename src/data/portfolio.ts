export type AccentTone = "teal" | "rust" | "amber" | "charcoal";

export interface ExperienceItem {
  number: string;
  client: string;
  role: string;
  period: string;
  focus: string;
  description?: string;
  accent: AccentTone;
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  iconName:
    | "Compass"
    | "TrendingUp"
    | "Users"
    | "PenTool"
    | "Workflow"
    | "Handshake";
  projectTypeOption: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const BRAND = {
  name: "Mr Eagle",
  realName: "Henry Raymond",
  handle: "@web3eaglealpha",
  email: "web3eaglealpha@gmail.com",
  calendlyUrl: "https://calendly.com/web3eaglealpha",
  xUrl: "https://x.com/web3eaglealpha",
  discordUrl: "https://discord.com/users/1293393764794236941",
  telegramUrl: "https://t.me/web3eaglealpha",
  linkedinUrl: "https://www.linkedin.com/in/henry-raymond-056b76421/",
  substackUrl: "https://substack.com/@web3eaglealpha",
  linktreeUrl: "https://linktr.ee/web3eaglealpha",
  telegramPowUrl: "https://t.me/+7rEbaBrVkVg1ZmU0",
  eagleImage: "/images/eagle-avatar.jpg",
  portraitImage: "/images/henry-raymond.jpg",
  shortBio:
    "I build for Web3 teams: Positioning, GTM, Growth and Community | Content Marketing | CMO @twin3_ai | Follow for Growth Tips.",
};

export interface SocialLinkItem {
  id: "discord" | "telegram" | "x" | "linkedin" | "substack";
  label: string;
  href: string;
  hoverColorClass: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "discord",
    label: "Discord",
    href: BRAND.discordUrl,
    hoverColorClass: "hover:border-[#5865F2] hover:text-[#7983F5]",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: BRAND.telegramUrl,
    hoverColorClass: "hover:border-[#29A9EB] hover:text-[#29A9EB]",
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: BRAND.xUrl,
    hoverColorClass: "hover:border-[#FFFDF8] hover:text-[#FFFDF8]",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: BRAND.linkedinUrl,
    hoverColorClass: "hover:border-[#38A3E4] hover:text-[#38A3E4]",
  },
  {
    id: "substack",
    label: "Substack",
    href: BRAND.substackUrl,
    hoverColorClass: "hover:border-[#FF6719] hover:text-[#FF6719]",
  },
];

export interface IdentitySlide {
  src: string;
  alt: string;
  name: string;
  subtitle: string;
  objectPosition: string;
}

export const IDENTITY_SLIDES: IdentitySlide[] = [
  {
    src: BRAND.eagleImage,
    alt: "Mr Eagle — Golden eagle wearing a dark teal hoodie and burnt-orange scarf",
    name: "Mr Eagle",
    subtitle: "@web3eaglealpha",
    objectPosition: "object-center",
  },
  {
    src: BRAND.portraitImage,
    alt: "Henry Raymond — Web3 marketer and growth strategist portrait",
    name: "Henry Raymond",
    subtitle: "Growth Strategist",
    objectPosition: "object-top",
  },
];

export const HERO_STATS = [
  {
    value: "7+",
    title: "Web3 teams",
    label: "Marketing, growth & ops",
  },
  {
    value: "3",
    title: "Growth lanes",
    label: "Positioning · GTM · Community",
  },
  {
    value: "7",
    title: "Years",
    label: "Building in tech",
  },
];

export const MARQUEE_TEAMS = [
  "twin3.ai",
  "Sylic AI (Previously Block AI)",
  "Munia Protocol",
  "Momentum Labs",
  "Pixiland",
  "TapTrend",
  "Stable Doc",
];

export const ABOUT_FOCUS_POINTS = [
  "Positioning and go-to-market strategy for Web3 products",
  "Growth systems connecting content, community, and conversion",
  "Content marketing that makes complex ideas easy to understand",
  "Hands-on leadership across distributed international teams",
];

export const ABOUT_PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "Find the signal",
    description:
      "Strip away technical clutter until the core value of the product is unmistakable to the people it is built for.",
  },
  {
    number: "02",
    title: "Make it travel",
    description:
      "Turn sharp positioning into narratives, content loops, and community rhythms that compound across channels.",
  },
  {
    number: "03",
    title: "Build for the long game",
    description:
      "Design marketing and operating foundations that stay credible long after launch week attention fades.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: "01",
    client: "twin3.ai",
    role: "Chief Marketing Officer",
    period: "Jan 2026 — Present · Taiwan",
    focus: "Positioning · GTM · Growth · Community · Content marketing",
    description:
      "Building the marketing direction for an AI and Web3 team — turning the product story into a clearer market presence and a system for consistent growth.",
    accent: "teal",
  },
  {
    number: "02",
    client: "Sylic AI (previously Block AI)",
    role: "Chief Operating Officer",
    period: "Nov 2025 — Jan 2026 · Türkiye",
    focus: "Operations · Team systems · Execution",
    description:
      "Worked across operations and execution to help a fast-moving AI team keep its people, priorities, and delivery moving in the same direction.",
    accent: "rust",
  },
  {
    number: "03",
    client: "Munia Protocol",
    role: "Project Manager",
    period: "Aug 2025 — Nov 2025 · Africa",
    focus: "Project management · Coordination · Delivery",
    description:
      "Coordinated delivery, Solana X positioning, KOL campaigns, and partner rollouts — helping scale the Telegram community past 10.9k subscribers.",
    accent: "amber",
  },
  {
    number: "04",
    client: "Momentum Labs",
    role: "Marketing Manager & Content Writer",
    period: "May 2025 · Austria",
    focus: "Marketing · Content · Brand voice",
    description:
      "Shaped brand voice, campaign copy, and content output alongside the leadership team to sharpen market communication.",
    accent: "charcoal",
  },
  {
    number: "05",
    client: "Pixiland",
    role: "Business Development Manager (BDM)",
    period: "Oct 2024 — Feb 2025",
    focus: "Business development · Partnerships · Growth",
    description:
      "Led Web3 gaming partnerships, co-marketing outreach, and ecosystem relationships for PixiLand: Age of Heroes to expand project reach.",
    accent: "teal",
  },
  {
    number: "06",
    client: "TapTrend",
    role: "Chief Growth Officer",
    period: "Apr 2024 — Nov 2024 · United States",
    focus: "Growth · Strategy · Positioning",
    description:
      "Directed organic user acquisition and TON ecosystem positioning, scaling the official Telegram community from 1k to 38.2k subscribers in 3 months.",
    accent: "rust",
  },
  {
    number: "07",
    client: "Stable Doc",
    role: "Community Manager",
    period: "Oct 2021 — Jan 2023 · United States",
    focus: "Community · Engagement · Moderation",
    description:
      "Managed daily community engagement, member onboarding, and moderation rhythms to keep users informed, supported, and active.",
    accent: "amber",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: "01",
    title: "Positioning & GTM",
    description:
      "Clarifying who the product is for, why it matters now, and how to bring it to market with a sharp, believable narrative.",
    iconName: "Compass",
    projectTypeOption: "Positioning & GTM",
  },
  {
    number: "02",
    title: "Growth Strategy",
    description:
      "Connecting acquisition, onboarding, and retention loops so attention turns into sustained product adoption rather than short-lived spikes.",
    iconName: "TrendingUp",
    projectTypeOption: "Growth strategy",
  },
  {
    number: "03",
    title: "Community Systems",
    description:
      "Building community structures, contributor rhythms, and communication channels that foster genuine trust and active participation.",
    iconName: "Users",
    projectTypeOption: "Community systems",
  },
  {
    number: "04",
    title: "Content Marketing",
    description:
      "Translating deep Web3 and AI concepts into crisp, human-first threads, articles, and brand messaging that travel organically.",
    iconName: "PenTool",
    projectTypeOption: "Content marketing",
  },
  {
    number: "05",
    title: "Operations & Project Management",
    description:
      "Aligning distributed teams, roadmaps, and shipping cadences so strategy is backed by reliable day-to-day execution.",
    iconName: "Workflow",
    projectTypeOption: "Operations / project management",
  },
  {
    number: "06",
    title: "Business Development",
    description:
      "Opening strategic ecosystem partnerships, co-marketing opportunities, and high-trust relationships that expand market reach.",
    iconName: "Handshake",
    projectTypeOption: "Business development",
  },
];

export const APPROACH_PILLARS: PrincipleItem[] = [
  {
    number: "01",
    title: "Clarity before noise",
    description:
      "Loud campaigns cannot fix a blurry story. When a team knows exactly what it stands for and who it serves, every channel works harder.",
  },
  {
    number: "02",
    title: "Systems over spikes",
    description:
      "One viral thread or launch announcement is rarely a strategy. Repeatable growth comes from connected positioning, content, and community habits.",
  },
  {
    number: "03",
    title: "Useful beats performative",
    description:
      "Web3 audiences spot empty hype fast. Teaching clearly, shipping consistently, and speaking like a real operator builds durable credibility.",
  },
];

export interface PowSlot {
  number: string;
  category: string;
  title: string;
  caption: string;
  imageSrc?: string;
}

export const POW_SLOTS: PowSlot[] = [
  {
    number: "01",
    category: "TapTrend · CGO",
    title: "Organic Channel Growth",
    caption:
      "Grew TapTrend Telegram channel from 1k to 38.2k subscribers in 3 months (181,478 total users).",
    imageSrc: "/images/pow/pow-01.jpg",
  },
  {
    number: "02",
    category: "Munia Protocol · Launch",
    title: "24-Hour Community Kickoff",
    caption:
      "Achieved 1k+ Telegram subscribers in under 24 hours and 500+ followers on X as official marketing launched.",
    imageSrc: "/images/pow/pow-02.jpg",
  },
  {
    number: "03",
    category: "Munia Protocol · Partnerships",
    title: "7K+ Subscribers & Exchange Partner",
    caption:
      "Scaled Telegram community to 7,065 subscribers alongside the Venkate Exchange partnership rollout.",
    imageSrc: "/images/pow/pow-03.jpg",
  },
  {
    number: "04",
    category: "Munia Protocol · Campaign",
    title: "10.9K Subscribers in One Month",
    caption:
      "Reached 10,949 Telegram subscribers and launched the $MUN narrative campaign after one month of intensive marketing.",
    imageSrc: "/images/pow/pow-04.jpg",
  },
  {
    number: "05",
    category: "Sylic AI (Block AI) · Onboarding",
    title: "Project Management & Content",
    caption:
      "Joined Block AI (now Sylic AI) as Project Manager and Content Writer inside a 2,158-member community.",
    imageSrc: "/images/pow/pow-05.jpg",
  },
  {
    number: "06",
    category: "Sylic AI (Block AI) · Leadership",
    title: "Promoted to Chief Operating Officer",
    caption:
      "Promoted to COO inside the core team based on operational execution and delivery impact.",
    imageSrc: "/images/pow/pow-06.jpg",
  },
  {
    number: "07",
    category: "Pixiland · Operations & BD",
    title: "PixiLand Core Team & Community",
    caption:
      "Worked directly inside the PixiLand: Age of Heroes Telegram community and ecosystem operations.",
    imageSrc: "/images/pow/pow-07.jpg",
  },
  {
    number: "08",
    category: "TapTrend · Content on X",
    title: "Ecosystem Traction Post (12.4K Views)",
    caption:
      "Organic X post spotlighting @TheTapTrend growth traction, generating 12.4K views.",
    imageSrc: "/images/pow/pow-08.jpg",
  },
  {
    number: "09",
    category: "Momentum Labs · Team",
    title: "Marketing & Content Operations",
    caption:
      "Collaborated inside the MomentumLabs leadership and marketing operations group.",
    imageSrc: "/images/pow/pow-09.jpg",
  },
  {
    number: "10",
    category: "Munia Protocol · Positioning",
    title: "X Brand Setup & KOL Campaign",
    caption:
      "Built @MuniaOfficial positioning on Solana and launched KOL & Ambassador recruitment.",
    imageSrc: "/images/pow/pow-10.jpg",
  },
  {
    number: "11",
    category: "Pixiland · Partnerships",
    title: "Business Development Announcement",
    caption:
      "Official partnership and BDM announcement connecting @web3eaglealpha with @pixilandsocial.",
    imageSrc: "/images/pow/pow-11.jpg",
  },
  {
    number: "12",
    category: "TapTrend · TON Amplification",
    title: "Community Quote-Repost (11.7K Views)",
    caption:
      "Official @TheTapTrend amplification driving 11.7K views, 820 reposts, and 856 likes.",
    imageSrc: "/images/pow/pow-12.jpg",
  },
  {
    number: "13",
    category: "Pixiland · Official Welcome",
    title: "Ecosystem Growth & BD Onboarding",
    caption:
      "Official welcome from @pixilandsocial highlighting Web3 partnerships and growth leadership.",
    imageSrc: "/images/pow/pow-13.jpg",
  },
];

export const PROJECT_TYPES = [
  "Positioning & GTM",
  "Growth strategy",
  "Community systems",
  "Content marketing",
  "Operations / project management",
  "Business development",
  "Something else",
] as const;

export const BUDGET_RANGES = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $50k",
  "$50k+",
  "Not sure yet",
] as const;
