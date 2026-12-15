import {
  compilePublicCorpus,
  type KnowledgeRecord,
  type KnowledgeSource
} from "./knowledge";

const REVIEWED_AT = "2026-12-15";

type RecordSeed = {
  recordId: string;
  entityType: KnowledgeRecord["entityType"];
  slug: string;
  name: string;
  disclosure: "public" | "limited";
  categories?: string[];
  aliases?: string[];
  tags?: string[];
  source: KnowledgeSource;
  facts: Record<string, unknown>;
  limitations?: string[];
  prohibitedClaims?: string[];
};

function createRecord(seed: RecordSeed): KnowledgeRecord {
  const sourceIds = [seed.source.sourceId];
  const facts = Object.fromEntries(
    Object.entries(seed.facts).map(([field, value]) => [
      field,
      {
        value,
        sourceIds,
        verification: "verified" as const,
        verifiedAt: REVIEWED_AT
      }
    ])
  );

  return {
    schemaVersion: 1,
    recordId: seed.recordId,
    entityType: seed.entityType,
    slug: seed.slug,
    name: seed.name,
    aliases: seed.aliases ?? [],
    categories: seed.categories ?? [],
    tags: seed.tags ?? [],
    disclosure: {
      level: seed.disclosure,
      allowedFields: Object.keys(facts),
      excludedFields: []
    },
    facts,
    limitations: seed.limitations ?? [],
    prohibitedClaims: seed.prohibitedClaims ?? [],
    sources: [seed.source],
    recordReviewedAt: REVIEWED_AT
  };
}

const seeds: RecordSeed[] = [
  {
    recordId: "profile:jayjaytgg",
    entityType: "profile",
    slug: "jayjaytgg",
    name: "JAYJAYTGG",
    disclosure: "public",
    categories: ["independent software builder", "software engineering"],
    tags: [
      "JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS",
      "PostgreSQL", "Supabase", "Neon", "Vercel", "AI applications",
      "product engineering", "frontend", "backend", "infrastructure",
      "background", "capabilities", "skills", "technologies", "approach"
    ],
    source: {
      sourceId: "src:profile:about-page",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/JAYJAYTGG/blob/JJTGG-patch-1/app/about/page.tsx",
      repository: "JJTGG/JAYJAYTGG",
      path: "app/about/page.tsx",
      ref: "JJTGG-patch-1",
      observedAt: REVIEWED_AT
    },
    facts: {
      role: "Independent software builder.",
      summary: "JAYJAYTGG builds independent software products, tools, experiments and systems, working across interfaces, application logic, data, integrations and the decisions that connect them.",
      workingApproach: "The public working approach is to investigate the problem and constraints, implement something testable, verify its behaviour with evidence, and improve it. The About page emphasizes understanding the whole system and avoiding complexity without a practical reason.",
      capabilities: [
        "Frontend engineering with JavaScript, TypeScript, React, Next.js, HTML and CSS.",
        "Backend application work involving server-side logic, APIs and authentication flows.",
        "Relational data modelling and PostgreSQL-backed application data, including Supabase and Neon.",
        "Infrastructure and integrations, including source-controlled workflows and Vercel deployments.",
        "AI application development around model APIs, user-controlled credentials and multi-model workflows.",
        "Product engineering and prototyping, including testing assumptions and refining implementations against constraints."
      ]
    },
    limitations: [
      "The listed capabilities describe areas represented in public project work, not proficiency scores or a claim that every technology is used in every project."
    ],
    prohibitedClaims: [
      "Do not infer years of experience, qualifications, employment history, proficiency ratings or personal details not stated in the public profile."
    ]
  },
  {
    recordId: "project:agore",
    entityType: "project",
    slug: "agore",
    name: "Agoré",
    disclosure: "limited",
    aliases: ["Agore"],
    categories: ["social platform", "products and platforms"],
    tags: ["social", "community", "profiles", "conversations", "communication"],
    source: {
      sourceId: "src:project:agore:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/Agore/blob/main/README.md",
      repository: "JJTGG/Agore",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A social platform project centred on people, content and communication, with a product direction spanning profiles, public conversations, social connections, discovery and private messaging.",
      repositoryUrl: "https://github.com/JJTGG/Agore"
    },
    limitations: [
      "The repository README describes product direction and explicitly warns that not every described feature is complete, stable or production-ready.",
      "Current feature completeness, privacy-policy approval and safety controls are not established by this record."
    ],
    prohibitedClaims: [
      "Do not describe every planned feature as shipped or independently verified.",
      "Do not claim the privacy policy is approved or that age is independently verified."
    ]
  },
  {
    recordId: "project:ai-arena",
    entityType: "project",
    slug: "ai-arena",
    name: "AI Arena",
    disclosure: "limited",
    categories: ["AI workspace", "products and platforms"],
    tags: ["AI", "multi-model", "model comparison", "artificial intelligence"],
    source: {
      sourceId: "src:project:ai-arena:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/ai-arena/blob/main/README.md",
      repository: "JJTGG/ai-arena",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A multi-model AI workspace for submitting a prompt to different AI models and comparing their responses.",
      websiteUrl: "https://ai-arena-red.vercel.app/",
      repositoryUrl: "https://github.com/JJTGG/ai-arena"
    },
    limitations: [
      "The README contains legacy descriptions of the public BYOK offering. This record deliberately limits claims to the product's general multi-model comparison purpose.",
      "Current model lineup, access paths, pricing, quotas and operational health are not verified here."
    ],
    prohibitedClaims: [
      "Do not repeat stale BYOK-only or Hosted Arena status claims as current facts.",
      "Do not promise model availability, pricing, quota or provider reliability."
    ]
  },
  {
    recordId: "project:trading-tools",
    entityType: "project",
    slug: "trading-tools",
    name: "Trading Tools",
    disclosure: "limited",
    categories: ["trading decision support", "tools and utilities"],
    tags: ["trading", "risk planning", "calculators", "market information"],
    source: {
      sourceId: "src:project:trading-tools:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/trading-tools/blob/main/README.md",
      repository: "JJTGG/trading-tools",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A trading decision-support workspace focused on researching markets, calculating risk, planning positions, recording decisions and reviewing outcomes."
    },
    limitations: [
      "This is a decision-support project, not a broker, exchange, signal-selling service or trade-execution platform."
    ],
    prohibitedClaims: [
      "Do not claim profitability, predictive accuracy, investment performance, guaranteed outcomes, trading execution or financial advice."
    ]
  },
  {
    recordId: "project:meayu",
    entityType: "project",
    slug: "meayu",
    name: "Meayu",
    disclosure: "limited",
    categories: ["personalized digital experiences", "products and platforms"],
    tags: ["personalization", "digital experiences", "experience platform"],
    source: {
      sourceId: "src:project:meayu:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/Meayu/blob/main/README.md",
      repository: "JJTGG/Meayu",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A platform direction for turning information and context about a person into a tailored digital experience that can be reviewed and shared.",
      repositoryUrl: "https://github.com/JJTGG/Meayu"
    },
    limitations: [
      "Current source and the latest observed production deployment are not aligned; this record does not describe current deployed capabilities."
    ],
    prohibitedClaims: [
      "Do not expose private architecture, roadmaps, contracts or implementation details.",
      "Do not present planned workflows as completed features."
    ]
  },
  {
    recordId: "project:craftmish",
    entityType: "project",
    slug: "craftmish",
    name: "Craftmish",
    disclosure: "public",
    source: {
      sourceId: "src:project:craftmish:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/craftmish/blob/main/README.md",
      repository: "JJTGG/craftmish",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      name: "Craftmish"
    },
    limitations: [
      "The README inspected for this record is title-only; no feature claims are made from it."
    ],
    prohibitedClaims: [
      "Do not claim a complete learning management system, learner accounts, certifications or persistent learner progress."
    ]
  },
  {
    recordId: "project:testing-ground",
    entityType: "project",
    slug: "testing-ground",
    name: "Testing Ground",
    disclosure: "limited",
    categories: ["research and experimentation", "engineering"],
    tags: ["experiments", "testing", "technology evaluation"],
    source: {
      sourceId: "src:project:testing-ground:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/testing-ground/blob/main/README.md",
      repository: "JJTGG/testing-ground",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "An environment for bringing external technologies into controlled experiments, testing them under defined conditions and preserving what is learned."
    },
    limitations: [
      "This record does not establish public access or the enforcement state of the restricted preview."
    ],
    prohibitedClaims: [
      "Do not publish a preview URL or claim that the deployed access restriction is correctly enforced.",
      "Do not describe it as a general-purpose benchmark platform or claim production LLM or market-evaluation results."
    ]
  },
  {
    recordId: "project:auren",
    entityType: "project",
    slug: "auren",
    name: "AUREN",
    disclosure: "public",
    categories: ["fictional storefront", "experiments"],
    tags: ["storefront", "ecommerce interface", "fictional demo"],
    source: {
      sourceId: "src:project:auren:portfolio-record",
      kind: "portfolio-record",
      uri: "https://github.com/JJTGG/JAYJAYTGG/blob/JJTGG-patch-1/lib/portfolio/projects.ts#L338-L385",
      repository: "JJTGG/JAYJAYTGG",
      path: "lib/portfolio/projects.ts",
      ref: "JJTGG-patch-1",
      lineStart: 338,
      lineEnd: 385,
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A fictional fashion and lifestyle storefront demonstration exploring product presentation, catalogue discovery and ecommerce interface design.",
      classification: "Fictional storefront experiment; not an operating commerce business.",
      websiteUrl: "https://auren-store-delta.vercel.app/",
      repositoryUrl: "https://github.com/JJTGG/auren-store"
    },
    limitations: [
      "Products and catalogue information are illustrative.",
      "There is no functioning shopping cart, checkout, payment processing, real order management, inventory or fulfilment system."
    ],
    prohibitedClaims: [
      "Never describe AUREN as an operating store or imply that real products can be purchased."
    ]
  },
  {
    recordId: "project:fake-os",
    entityType: "project",
    slug: "fake-os",
    name: "Fake OS",
    disclosure: "limited",
    categories: ["browser simulation", "experiments"],
    tags: ["desktop simulation", "browser interface", "web app"],
    source: {
      sourceId: "src:project:fake-os:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/fake-os/blob/main/README.md",
      repository: "JJTGG/fake-os",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A browser-based desktop simulation built with web technologies.",
      classification: "Browser interface experiment, not a real operating system.",
      repositoryUrl: "https://github.com/JJTGG/fake-os"
    },
    limitations: [
      "Current deployment availability is not verified."
    ],
    prohibitedClaims: [
      "Do not describe Fake OS as a kernel-level or general-purpose operating system.",
      "Do not claim the demo is currently live."
    ]
  },
  {
    recordId: "project:tgg-hub",
    entityType: "project",
    slug: "tgg-hub",
    name: "TGG HUB",
    disclosure: "limited",
    categories: ["independent product ecosystem"],
    tags: ["ecosystem", "independent products", "TGG"],
    source: {
      sourceId: "src:project:tgg-hub:readme",
      kind: "repository-file",
      uri: "https://github.com/TGG-HUB-Ecosystem/tgg-hub/blob/main/README.md",
      repository: "TGG-HUB-Ecosystem/tgg-hub",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "The ecosystem layer for products, tools and ideas built under TGG, intended to let independent products evolve while retaining their own identity and direction."
    },
    limitations: [
      "The README contains stale project-status labels; this record does not reproduce them."
    ],
    prohibitedClaims: [
      "Do not imply that unified accounts or authentication across products are already implemented."
    ]
  },
  {
    recordId: "project:alvora",
    entityType: "project",
    slug: "alvora",
    name: "ALVORA",
    disclosure: "limited",
    source: {
      sourceId: "src:project:alvora:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/ALVORA/blob/main/README.md",
      repository: "JJTGG/ALVORA",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      name: "ALVORA"
    },
    limitations: [
      "The inspected README provides only the project title. No purpose, lifecycle or capability claims are exported from it."
    ],
    prohibitedClaims: [
      "Do not describe ALVORA as production-ready or publicly available."
    ]
  },
  {
    recordId: "project:buildtrace",
    entityType: "project",
    slug: "buildtrace",
    name: "BuildTrace",
    disclosure: "limited",
    categories: ["project memory", "developer tools"],
    tags: ["project continuity", "development history", "offline-first"],
    source: {
      sourceId: "src:project:buildtrace:validation-readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/BuildTrace/blob/validation/phase-0-workspace-spike/README.md",
      repository: "JJTGG/BuildTrace",
      path: "README.md",
      ref: "validation/phase-0-workspace-spike",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "An open-source project-memory and continuity platform intended to preserve project history, experiments, decisions, blockers, evidence and context needed to resume work.",
      lifecycle: "Pre-implementation product; Phase 0 product and technical validation is the current milestone."
    },
    limitations: [
      "The product is not yet a usable application. The separate Phase 0 workspace validation prototype is not the completed product."
    ],
    prohibitedClaims: [
      "Do not claim completed end-to-end product workflows, authentication, offline synchronization, production database, deployment or licensing validation."
    ]
  },
  {
    recordId: "project:nexvarin",
    entityType: "project",
    slug: "nexvarin",
    name: "NEXVARIN",
    disclosure: "limited",
    categories: ["infrastructure engineering"],
    tags: ["infrastructure", "self-managed systems", "developer infrastructure"],
    source: {
      sourceId: "src:project:nexvarin:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/NEXVARIN/blob/main/README.md",
      repository: "JJTGG/NEXVARIN",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "An independent infrastructure engineering project focused on building interoperable systems with greater ownership, control and operational autonomy."
    },
    limitations: [
      "Production readiness is not established."
    ],
    prohibitedClaims: [
      "Do not disclose internal engine architecture, security models, operational configuration or unfinished capabilities."
    ]
  },
  {
    recordId: "project:linkspan",
    entityType: "project",
    slug: "linkspan",
    name: "LINKSPAN",
    disclosure: "limited",
    categories: ["integration infrastructure", "orchestration"],
    tags: ["integrations", "orchestration", "APIs", "infrastructure"],
    source: {
      sourceId: "src:project:linkspan:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/LINKSPAN/blob/main/README.md",
      repository: "JJTGG/LINKSPAN",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "Integration and orchestration infrastructure intended to connect external platforms and services through consistent provider contracts.",
      lifecycle: "Initial implementation-bootstrap phase."
    },
    limitations: [
      "The README describes an initial implementation-bootstrap phase; product direction and provisional architecture are not proof of completed capabilities."
    ],
    prohibitedClaims: [
      "Do not expose private architecture or claim that the complete integration platform is operational.",
      "Do not claim the public name is legally cleared or collision-free."
    ]
  },
  {
    recordId: "project:clutchtopup",
    entityType: "project",
    slug: "clutchtopup",
    name: "ClutchTopUp",
    disclosure: "limited",
    source: {
      sourceId: "src:project:clutchtopup:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/clutchtopup/blob/main/README.md",
      repository: "JJTGG/clutchtopup",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      name: "ClutchTopUp"
    },
    limitations: [
      "The inspected README is title-only; no service, lifecycle or availability claims are exported."
    ],
    prohibitedClaims: [
      "Do not describe ClutchTopUp as an operating service or disclose internal supplier, wallet, payment, pricing or rebuild details."
    ]
  },
  {
    recordId: "project:ludivon",
    entityType: "project",
    slug: "ludivon",
    name: "LUDIVON",
    disclosure: "limited",
    categories: ["gaming and technology publication"],
    tags: ["gaming", "technology", "guides", "editorial"],
    source: {
      sourceId: "src:project:ludivon:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/LUDIVON/blob/main/README.md",
      repository: "JJTGG/LUDIVON",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "An intended independent publication focused on practical gaming and technology guides."
    },
    limitations: [
      "The inspected main branch contained draft articles only; publication, launch and indexing are not verified."
    ],
    prohibitedClaims: [
      "Do not claim published articles, an active audience, indexing or regular publication."
    ]
  },
  {
    recordId: "project:packetstorm",
    entityType: "project",
    slug: "packetstorm",
    name: "PacketStorm",
    disclosure: "limited",
    categories: ["system simulator", "engineering experiments"],
    tags: ["system architecture", "traffic simulation", "load balancing", "queues"],
    source: {
      sourceId: "src:project:packetstorm:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/PacketStorm/blob/main/README.md",
      repository: "JJTGG/PacketStorm",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "An interactive system-architecture and traffic simulator for exploring components and traffic behaviour.",
      classification: "Simulator and engineering demonstration, not production infrastructure."
    },
    limitations: [
      "Deployment metadata does not establish production performance or reliability."
    ],
    prohibitedClaims: [
      "Do not claim production-infrastructure readiness, verified performance or reliability."
    ]
  },
  {
    recordId: "project:blackbox",
    entityType: "project",
    slug: "blackbox",
    name: "BLACKBOX",
    disclosure: "limited",
    categories: ["incident response", "engineering operations"],
    tags: ["incident response", "engineering operations"],
    source: {
      sourceId: "src:project:blackbox:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/BLACKBOX/blob/main/README.md",
      repository: "JJTGG/BLACKBOX",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A project focused on incident response and engineering operations."
    },
    limitations: [
      "The public record intentionally contains no implementation or operational detail."
    ],
    prohibitedClaims: [
      "Do not expose internal architecture, agent implementation, authorization design, execution mechanisms or operational details."
    ]
  },
  {
    recordId: "project:vortyx-t-0",
    entityType: "project",
    slug: "vortyx-t-0",
    name: "Vortyx-T-0",
    disclosure: "limited",
    categories: ["event-driven prototype", "engineering experiments"],
    tags: ["events", "state", "decision runtime"],
    source: {
      sourceId: "src:project:vortyx-t-0:interface",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/Vortyx-T-0/blob/main/app/page.tsx",
      repository: "JJTGG/Vortyx-T-0",
      path: "app/page.tsx",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A prototype interface for exploring event-driven decisions and application state.",
      classification: "Experimental prototype."
    },
    limitations: [
      "The README is title-only and the broader runtime behaviour is not established by this interface source."
    ],
    prohibitedClaims: [
      "Do not claim robust persistence, production behaviour, autonomous decision quality or guaranteed runtime behaviour."
    ]
  },
  {
    recordId: "project:ecotrack-js",
    entityType: "project",
    slug: "ecotrack-js",
    name: "EcoTrack.js",
    disclosure: "limited",
    categories: ["environmental activity tracking", "web demo"],
    tags: ["environment", "activity tracking", "web application"],
    source: {
      sourceId: "src:project:ecotrack-js:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/EcoTrack.js/blob/main/README.md",
      repository: "JJTGG/EcoTrack.js",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A web demo for recording everyday activities related to personal environmental impact.",
      classification: "Incomplete web demonstration."
    },
    limitations: [
      "Emissions calculation and durable activity persistence are not established as implemented."
    ],
    prohibitedClaims: [
      "Do not claim calculated carbon footprints, durable storage or verified live availability."
    ]
  },
  {
    recordId: "project:ecotrack-py",
    entityType: "project",
    slug: "ecotrack-py",
    name: "EcoTrack.py",
    disclosure: "limited",
    categories: ["carbon footprint toolkit", "Python"],
    tags: ["environment", "carbon footprint", "Python", "activity tracking"],
    source: {
      sourceId: "src:project:ecotrack-py:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/EcoTrack.py/blob/main/README.md",
      repository: "JJTGG/EcoTrack.py",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A Python-based tool for exploring personal carbon-footprint tracking through everyday activity data."
    },
    limitations: [
      "Default simple-path emission factors are illustrative, no production-approved factor dataset is bundled, and activity tracking is in-memory."
    ],
    prohibitedClaims: [
      "Do not claim scientifically validated emissions accuracy, production-approved factor data or durable activity storage.",
      "Keep EcoTrack.py distinct from EcoTrack.js."
    ]
  },
  {
    recordId: "project:pasinux",
    entityType: "project",
    slug: "pasinux",
    name: "pasinux",
    disclosure: "public",
    categories: ["systems learning", "operating-system kernel"],
    tags: ["x86", "kernel", "C", "assembly", "systems programming"],
    source: {
      sourceId: "src:project:pasinux:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/pasinux/blob/main/README.md",
      repository: "JJTGG/pasinux",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A hobby x86 operating-system kernel and systems-learning project.",
      classification: "Hobby and learning project, not a general-purpose production operating system.",
      repositoryUrl: "https://github.com/JJTGG/pasinux"
    },
    limitations: [
      "README-described boot and kernel capabilities were not independently verified in this review."
    ],
    prohibitedClaims: [
      "Do not present README-described kernel capabilities as independently tested or describe pasinux as a production operating system."
    ]
  },
  {
    recordId: "project:perpetual",
    entityType: "project",
    slug: "perpetual",
    name: "Perpetual",
    disclosure: "limited",
    categories: ["dashboard experiment", "self-updating systems"],
    tags: ["dashboard", "scheduled updates", "self-repair experiment"],
    source: {
      sourceId: "src:project:perpetual:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/perpetual/blob/main/README.md",
      repository: "JJTGG/perpetual",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A self-updating dashboard experiment exploring scheduled data refresh, automated checks and bounded self-repair.",
      classification: "Experimental system."
    },
    limitations: [
      "Passing scheduled workflow runs do not establish uninterrupted uptime or reliable autonomous repair."
    ],
    prohibitedClaims: [
      "Do not claim uninterrupted operation, production reliability, market-data accuracy or guaranteed autonomous repair."
    ]
  },
  {
    recordId: "project:self-updating-system",
    entityType: "project",
    slug: "self-updating-system",
    name: "Self-Updating System",
    disclosure: "limited",
    categories: ["data pipeline experiment", "self-updating systems"],
    tags: ["scheduled pipeline", "data ingestion", "self-repair experiment"],
    source: {
      sourceId: "src:project:self-updating-system:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/self-updating-system/blob/main/README.md",
      repository: "JJTGG/self-updating-system",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "An experiment exploring scheduled data pipelines, automated validation and bounded self-repair.",
      classification: "Experimental system."
    },
    limitations: [
      "Recent scheduled runs failed because a required data-source configuration was missing; current operation is not verified."
    ],
    prohibitedClaims: [
      "Do not claim successful continuous ingestion, production reliability or autonomous repair."
    ]
  },
  {
    recordId: "project:alder-grove-schools",
    entityType: "project",
    slug: "alder-grove-schools",
    name: "Alder Grove Schools",
    disclosure: "public",
    categories: ["fictional school website", "frontend demonstration"],
    tags: ["fictional", "school website", "web design"],
    source: {
      sourceId: "src:project:alder-grove-schools:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/alder-grove-schools/blob/main/README.md",
      repository: "JJTGG/alder-grove-schools",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A fictional school website concept demonstrating how a school could present educational information through a multi-page experience.",
      classification: "Fictional website demonstration; not an operating school.",
      repositoryUrl: "https://github.com/JJTGG/alder-grove-schools"
    },
    limitations: [
      "Alder Grove Schools is fictional; all school information is illustrative and does not describe a real institution."
    ],
    prohibitedClaims: [
      "Do not imply the school operates, enrols students or provides real educational services."
    ]
  },
  {
    recordId: "project:havenwell-pharmacy-demo",
    entityType: "project",
    slug: "havenwell-pharmacy-demo",
    name: "Havenwell Pharmacy Demo",
    disclosure: "public",
    categories: ["fictional pharmacy website", "frontend demonstration"],
    tags: ["fictional", "pharmacy website", "health communication", "web design"],
    source: {
      sourceId: "src:project:havenwell-pharmacy-demo:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/havenwell-pharmacy-demo/blob/main/README.md",
      repository: "JJTGG/havenwell-pharmacy-demo",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A fictional community-pharmacy website concept demonstrating frontend design, service information structure and responsible health-related communication.",
      classification: "Fictional pharmacy website concept; not an operating pharmacy.",
      repositoryUrl: "https://github.com/JJTGG/havenwell-pharmacy-demo"
    },
    limitations: [
      "The concept is not a live pharmacy platform."
    ],
    prohibitedClaims: [
      "Do not claim medicine ordering, prescription handling, patient accounts, clinical services or medical advice."
    ]
  },
  {
    recordId: "project:cv-studio",
    entityType: "project",
    slug: "cv-studio",
    name: "CV Studio",
    disclosure: "public",
    categories: ["CV creation", "browser-based document workspace"],
    tags: ["CV", "resume", "templates", "local-first", "JSON export", "PDF"],
    source: {
      sourceId: "src:project:cv-studio:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/cv-generator/blob/main/README.md",
      repository: "JJTGG/cv-generator",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A browser-based CV workspace for creating, organizing and exporting professional CVs.",
      verifiedCapabilities: [
        "Create and edit CV documents in a browser workspace.",
        "Start from templates and manage multiple local CV documents.",
        "Import and export JSON backups.",
        "Print or save a PDF through the browser."
      ],
      repositoryUrl: "https://github.com/JJTGG/cv-generator"
    },
    limitations: [
      "CVs remain in the browser unless exported; the README does not describe account-based or server-side CV storage.",
      "Usability, accessibility and print-output quality have not been independently evaluated here."
    ],
    prohibitedClaims: [
      "Do not claim accounts, server-side CV storage, remote CV APIs or guaranteed PDF/print quality."
    ]
  },
  {
    recordId: "project:hello-world",
    entityType: "project",
    slug: "hello-world",
    name: "Hello World",
    disclosure: "public",
    categories: ["beginner learning", "Git and GitHub education"],
    tags: ["Git", "GitHub", "beginner", "guides", "exercises"],
    source: {
      sourceId: "src:project:hello-world:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/hello-world/blob/main/README.md",
      repository: "JJTGG/hello-world",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "A beginner-friendly learning site for people starting with Git, GitHub and software development.",
      verifiedCapabilities: [
        "Seven short learning guides.",
        "Practical exercises paired with the guides.",
        "Lesson completion tracked in the visitor's browser."
      ],
      repositoryUrl: "https://github.com/JJTGG/hello-world"
    },
    limitations: [
      "Lesson completion is stored in browser localStorage; there are no accounts or server-side progress records."
    ],
    prohibitedClaims: [
      "Do not describe Hello World as a commercial product or an account-based learning platform."
    ]
  },
  {
    recordId: "project:trading-signal-dropper",
    entityType: "project",
    slug: "trading-signal-dropper",
    name: "Trading Signal Dropper",
    disclosure: "limited",
    source: {
      sourceId: "src:project:trading-signal-dropper:readme",
      kind: "repository-file",
      uri: "https://github.com/JJTGG/trading-signal-dropper/blob/main/README.md",
      repository: "JJTGG/trading-signal-dropper",
      path: "README.md",
      ref: "main",
      observedAt: REVIEWED_AT
    },
    facts: {
      name: "Trading Signal Dropper"
    },
    limitations: [
      "The inspected README is title-only; no operating status or capability claims are exported."
    ],
    prohibitedClaims: [
      "Do not claim performance, profitability, predictive accuracy, reliability, live operation, user outcomes or financial advice."
    ]
  },
  {
    recordId: "capability:contact-page",
    entityType: "capability",
    slug: "contact",
    name: "Contact page",
    disclosure: "public",
    categories: ["portfolio navigation"],
    tags: ["contact", "email", "phone", "written enquiry", "collaboration"],
    source: {
      sourceId: "src:portfolio:contact-page",
      kind: "portfolio-page",
      uri: "https://jayjaytgg.vercel.app/contact",
      observedAt: REVIEWED_AT
    },
    facts: {
      purpose: "The public Contact page is the portfolio route for written enquiries.",
      url: "https://jayjaytgg.vercel.app/contact"
    },
    limitations: [
      "The assistant does not expose direct contact details."
    ],
    prohibitedClaims: [
      "Do not reproduce email addresses or phone numbers; direct visitors to the public Contact page."
    ]
  },
  {
    recordId: "contribution:inalpha-pr-257",
    entityType: "contribution",
    slug: "inalpha-pr-257",
    name: "Inalpha contribution",
    disclosure: "limited",
    categories: ["open-source contribution", "engineering evidence"],
    tags: ["Inalpha", "pull request", "open source", "testing"],
    source: {
      sourceId: "src:contribution:inalpha-pr-257",
      kind: "pull-request",
      uri: "https://github.com/mirror29/inalpha/pull/257",
      repository: "mirror29/inalpha",
      path: "pull/257",
      ref: "merged",
      observedAt: REVIEWED_AT
    },
    facts: {
      contributionSummary: "A merged external contribution that added a proposed E1 search-accounting and evaluation-evidence contract document, plus a run-scoped exact candidate-source lookup integration test.",
      pullRequestUrl: "https://github.com/mirror29/inalpha/pull/257",
      repositoryName: "mirror29/inalpha"
    },
    limitations: [
      "This is an external contribution, not an owned product or a claim of project maintainership."
    ],
    prohibitedClaims: [
      "Do not claim runtime accounting, statistical integration, DSR/PBO implementation, LLM behaviour changes or execution/authorization changes."
    ]
  }
];

export const publicKnowledgeRecords = seeds.map(createRecord);

export const publicKnowledgeCorpus = compilePublicCorpus(publicKnowledgeRecords, {
  asOf: REVIEWED_AT,
  maxRecords: 50,
  maxFactsPerRecord: 20
});
