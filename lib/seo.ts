import type { Metadata } from "next";
import { AUDIT_FAQ, TECH_FAQ } from "./content";

/**
 * Single source of truth for everything search engines and AI agents read:
 * metadata, canonical URLs, sitemap, robots, llms.txt and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL in the deploy environment if the production domain is not omgx.ai.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://omgx.ai").replace(/\/$/, "");
export const SITE_NAME = "OMGX AI";
export const TAGLINE = "Think beyond. Engineer what's next.";
export const EMAIL = "hello@omgx.ai";
export const DESCRIPTION =
  "OMGX AI turns complex operational challenges into intelligent, engineered solutions: a 21-day Operations Audit, AI, industrial automation, immersive systems and hardware engineering.";

export const KEYWORDS = [
  "OMGX AI",
  "21-day operations audit",
  "industrial automation",
  "applied AI for manufacturing",
  "SCADA",
  "PLC and HMI engineering",
  "machine downtime",
  "predictive maintenance",
  "industrial IoT",
  "AR VR XR industrial training",
  "hardware engineering",
  "embedded systems",
  "Bona fide Digital Services",
  "Bengaluru",
];

export type PageKey = "/" | "/audit" | "/solutions" | "/engineering" | "/technologies" | "/projects" | "/about" | "/contact";

type PageDef = {
  name: string;
  description: string;
  schema: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  priority: number;
  changeFrequency: "weekly" | "monthly";
};

/** Descriptions are the same text each page shows search engines in its <meta description>. */
export const PAGES: Record<PageKey, PageDef> = {
  "/": {
    name: "OMGX AI: industrial operations audit, AI and automation",
    description:
      "OMGX AI finds where industrial operations lose value in a 21-day audit, then engineers AI, automation and immersive systems that fix it.",
    schema: "WebPage",
    priority: 1,
    changeFrequency: "weekly",
  },
  "/audit": {
    name: "21-day Operations Audit",
    description:
      "A fixed-scope engineering assessment: understand the operation in 21 days, analyse the seven losses, and receive a prioritised implementation roadmap.",
    schema: "WebPage",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  "/solutions": {
    name: "What we offer: AI, industrial automation, AR/VR/XR and hardware",
    description:
      "What OMGX AI offers: AI agents and machine learning, PLC / SCADA industrial automation and robotics, AR / VR / XR training and maintenance, and hardware engineering. Includes agentic ANDON / SCADA, XR maintenance glasses and a VR training studio.",
    schema: "CollectionPage",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/engineering": {
    name: "Engineering method: nine stages",
    description:
      "A nine-stage method that treats hardware, software, control and AI as one system — designed, integrated, tested and validated in the plant.",
    schema: "WebPage",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/technologies": {
    name: "Technologies and stack",
    description:
      "Control, data, AI, application, immersive and edge stacks — chosen after the architecture, not before it. Engineering experience across six countries.",
    schema: "WebPage",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  "/projects": {
    name: "Projects and engineering heritage",
    description:
      "Projects delivered by Bona fide Digital Services, our previous company — and the current status of OMGX AI work. Clearly attributed, nothing invented.",
    schema: "CollectionPage",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/about": {
    name: "About OMGX AI",
    description:
      "OMGX AI is an applied AI and industrial engineering company. We assess operations before we automate them, and we stay accountable for the result.",
    schema: "AboutPage",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  "/contact": {
    name: "Contact OMGX AI",
    description: "Request a 21-day operations audit or a technical conversation with an OMGX AI engineer.",
    schema: "ContactPage",
    priority: 0.7,
    changeFrequency: "monthly",
  },
};

export const ROUTES = Object.keys(PAGES) as PageKey[];

export const abs = (path: string) => `${SITE_URL}${path}`;

/**
 * Per-page metadata. The browser tab title stays "OMGX AI" on every page (set in the layout);
 * search snippets and social cards use the description, canonical URL and the OG card.
 */
const OG_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "OMGX AI: Think beyond. Engineer what's next." };

export function pageMeta(path: PageKey): Metadata {
  const p = PAGES[path];
  return {
    description: p.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: path === "/" ? `${SITE_NAME}: ${TAGLINE}` : `${p.name} | ${SITE_NAME}`,
      description: p.description,
      url: path,
      locale: "en_IN",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: path === "/" ? `${SITE_NAME}: ${TAGLINE}` : `${p.name} | ${SITE_NAME}`,
      description: p.description,
      images: [OG_IMAGE.url],
    },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/** Organisation + website entities, emitted once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: ["OMGX", "OMGX AI Private Limited"],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: abs("/icon.png"), width: 512, height: 512 },
        image: abs("/opengraph-image.png"),
        slogan: TAGLINE,
        description: DESCRIPTION,
        email: EMAIL,
        address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
        contactPoint: [
          { "@type": "ContactPoint", contactType: "sales", email: EMAIL, availableLanguage: ["English"], url: abs("/contact") },
        ],
        knowsAbout: [
          "Industrial automation",
          "SCADA, PLC and HMI systems",
          "Artificial intelligence and machine learning",
          "Industrial IoT and data acquisition",
          "Predictive maintenance",
          "Augmented, virtual and extended reality",
          "Embedded hardware engineering",
          "Manufacturing operations assessment",
        ],
        makesOffer: {
          "@type": "Offer",
          itemOffered: { "@id": `${abs("/audit")}#service` },
        },
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

type Faq = { q: string; a: string }[];

/** WebPage + breadcrumb (+ FAQPage / Service where the page shows that content). */
export function pageGraph(path: PageKey, opts: { faq?: Faq; service?: boolean } = {}) {
  const p = PAGES[path];
  const url = abs(path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": p.schema,
      "@id": `${url}#webpage`,
      url,
      name: p.name,
      description: p.description,
      inLanguage: "en",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: abs("/opengraph-image.png") },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement:
        path === "/"
          ? [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }]
          : [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: p.name, item: url },
            ],
    },
  ];

  if (opts.service) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: "21-day Operations Audit",
      serviceType: "Industrial operations assessment",
      description:
        "A fixed-scope engineering assessment in three phases (understand, analyse, recommend) across seven loss categories, ending in a prioritised implementation roadmap. Implementation is scoped separately.",
      provider: { "@id": ORG_ID },
      url,
    });
  }

  if (opts.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: opts.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export const HOME_FAQ: Faq = [...AUDIT_FAQ, ...TECH_FAQ];

/** AI crawlers and agents that are explicitly welcome, so the site can be read, cited and summarised. */
export const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "CCBot",
  "YouBot",
];
