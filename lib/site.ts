export const site = {
  name: "Wiwana",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://wiwana.com").replace(/\/$/, ""),
  tagline: "Websites and apps that do real work.",
  description:
    "Wiwana designs and ships AI-native websites, web apps and cross-platform mobile apps for teams in the US, Canada, UK/EU and Australia. Senior engineers, fixed scope, production quality.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sddzlsc@gmail.com",
  phoneDisplay: "+86 183 1585 2058",
  phoneHref: "tel:+8618315852058",
  markets: ["United States", "Canada", "United Kingdom & EU", "Australia"],
  updated: "2026-12-25",
} as const;

export function mailto(subject = "Website or app project", body = "") {
  const query = new URLSearchParams({ subject });
  if (body) query.set("body", body);
  return `mailto:${site.email}?${query.toString()}`;
}

export const offers = {
  website: { name: "Focused website", from: 1900 },
  app: { name: "Web app", from: 4900 },
  mobile: { name: "Cross-platform mobile app", from: 6900 },
  care: { name: "Care & evolution", from: 300, unit: "month" },
} as const;

export type Service = {
  slug: string;
  number: string;
  name: string;
  short: string;
  cardBlurb: string;
  cardPoints: string[];
  pricing: string;
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    number: "01",
    name: "Website development",
    short: "Websites",
    cardBlurb:
      "Fast, clear, AI-native websites that explain the offer, earn search and AI citations, and turn visitors into conversations.",
    cardPoints: [
      "Positioning, page structure and copy direction",
      "Next.js, headless CMS, technical SEO and GEO",
      "Launch, analytics and a clean handover",
    ],
    pricing: "Focused websites from US$1,900",
    keywords: [
      "ai website development company",
      "website development for b2b",
      "seo ready website development",
      "next js website development agency",
    ],
  },
  {
    slug: "app-development",
    number: "02",
    name: "App development",
    short: "Apps",
    cardBlurb:
      "Web apps, customer portals and cross-platform mobile apps for real workflows and real users — designed around one job, shipped in weeks.",
    cardPoints: [
      "Web apps, portals and internal tools",
      "Cross-platform mobile apps with React Native",
      "APIs, auth, payments and deployment",
    ],
    pricing: "Web apps from US$4,900 · mobile apps from US$6,900",
    keywords: [
      "ai app development company",
      "custom web app development agency",
      "cross platform app development company",
      "react native app development agency",
    ],
  },
  {
    slug: "mvp-development",
    number: "03",
    name: "MVP development",
    short: "MVPs",
    cardBlurb:
      "A focused first release for founders and product teams: one core journey, production quality, and a codebase your team can own.",
    cardPoints: [
      "One core user journey, not a wish list",
      "4–6 week first release where scope allows",
      "Handover with docs, analytics and an owner",
    ],
    pricing: "Focused MVPs from US$4,900",
    keywords: [
      "mvp development agency",
      "saas mvp development company",
      "ai mvp development",
      "build an mvp without a full time dev team",
    ],
  },
];

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "How much does a website or app cost?",
    a: "A focused website starts at US$1,900, a web app or MVP at US$4,900, and a cross-platform mobile app at US$6,900. The exact figure depends on the number of pages or screens, integrations, content work and the security you need. After a 20-minute call we send a written scope and fixed quote.",
  },
  {
    q: "How long will it take?",
    a: "A focused website usually takes two to four weeks. A web app or MVP is typically four to eight weeks after scope is agreed; a cross-platform mobile app is usually six to ten weeks. Timelines depend on the number of user journeys, integrations and how quickly content and feedback arrive.",
  },
  {
    q: "Do you work with teams in the US, Canada, UK, EU and Australia?",
    a: "Yes. We work remotely from UTC+8 and keep overlapping hours for North America, the UK, Europe and Australia. We have experience delivering in English for global teams. You get a named engineer and predictable written updates.",
  },
  {
    q: "Will my website rank on Google and get cited by AI search?",
    a: "We build the technical foundation: clean server-rendered HTML, one page per search intent, unique titles and descriptions, schema, canonical URLs, fast pages, sitemap, robots and llms.txt. Ranking also depends on the strength of the offer, original content and external mentions. We will not promise a position; we will build something that deserves to rank.",
  },
  {
    q: "Do you use templates?",
    a: "We start from proven patterns where they save time. That is not the same as reselling a theme. The layout, content structure and integrations are built around your product. The code lives in your repository and you own it at the end.",
  },
  {
    q: "Can you build AI features into the website or app?",
    a: "Yes. We keep AI where it helps: support triage, search, structured data extraction or a narrow assistant. For deeper AI agents and forward-deployed engineering, our sister practice GreenFDE does that work. We will not add a chatbot just because a competitor did.",
  },
  {
    q: "Who owns the code and accounts?",
    a: "You do. We build in your repository and under your accounts where possible. The handover includes the repository, environment notes, analytics, a short runbook and training. Our Care & evolution plan starts at US$300/month if you want us to keep improving it.",
  },
];

export const navLinks = [
  { href: "/services/website-development/", label: "Websites" },
  { href: "/services/app-development/", label: "Apps" },
  { href: "/services/mvp-development/", label: "MVPs" },
  { href: "/pricing/", label: "Pricing" },
];
