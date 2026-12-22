/**
 * Detail page content for each competency and skill card.
 * Keyed by slug. Every claim maps to a resume bullet or a public link.
 */

export const ROLES = {
  sixtyfour: { company: "Sixtyfour AI", role: "Head of Product", period: "2026" },
  deepgram: { company: "Deepgram", role: "Staff PM / DX Lead", period: "2023 – 2026" },
  apollo: { company: "Apollo GraphQL", role: "Staff PM, Apollo Clients", period: "2022" },
  newrelic: { company: "New Relic", role: "Sr. Developer Enablement PM", period: "2020 – 2022" },
  ethopass: { company: "Ethopass", role: "Head of Product", period: "2018 – 2019" },
  jumpcloud: { company: "JumpCloud", role: "Senior PM", period: "2017 – 2018" },
  simpleenergy: { company: "Simple Energy", role: "Director of Product", period: "2015 – 2017" },
  sendgrid: { company: "SendGrid", role: "Product Manager", period: "2012 – 2015" },
  personal: { company: "Personal projects", role: "Builder", period: "ongoing" },
};

const gh = (path) => `https://github.com/${path}`;

export const details = {
  /* ---------- Competencies ---------- */
  "product-management": {
    summary:
      "14 years shipping developer products. First product hire twice, at Sixtyfour and Ethopass.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Doubled MRR in 6 months as the first product hire",
          "Shipped features 10x faster with AI-assisted development",
        ],
      },
      {
        org: "simpleenergy",
        points: [
          "Launched a Shopify marketplace that sold $800K in its first 3 months",
          "Patented an Energy Rebate Engine that cut processing from 6 weeks to real time",
        ],
      },
      {
        org: "sendgrid",
        points: [
          "Built the Email Template Engine used by 50,000 non-technical users",
        ],
      },
    ],
    links: [
      { label: "Patent US 20210342877", url: "https://patents.google.com/patent/US20210342877A1/en" },
      { label: "ethopass.com", url: "https://www.ethopass.com" },
    ],
  },

  "developer-relations": {
    summary:
      "Building the demos, SDKs and content that get developers to a first API call.",
    work: [
      {
        org: "deepgram",
        points: [
          "Built 50 demo apps for real-world use cases that drove API adoption",
          "Owned developer experience end to end, with usage passing 1B API calls",
        ],
      },
      {
        org: "apollo",
        points: [
          "Wrote technical blogs on Apollo Client",
          "Contributed code to 15 open-source repos",
        ],
      },
      {
        org: "newrelic",
        points: ["Contributed code to 50 open-source repos"],
      },
    ],
    links: [
      { label: "deepgram-starters", url: gh("deepgram-starters") },
      { label: "deepgram-demos-flux-agent", url: gh("deepgram-devs/deepgram-demos-flux-agent") },
      { label: "Apollo blog posts", url: "https://www.apollographql.com/blog/author/jpvajda" },
      { label: "newrelic/developer-website", url: gh("newrelic/developer-website") },
    ],
  },

  "plg-growth": {
    summary:
      "Designing funnels, onboarding and expansion loops that turn API users into paying customers.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Built the acquisition funnel, onboarding flow and expansion loops",
          "Doubled MRR in 6 months and grew credit consumption 5x",
          "Cut time-to-value by 15 minutes, reducing early drop-off",
        ],
      },
      {
        org: "newrelic",
        points: [
          "Shipped observability quickstarts that set up monitoring in under 10 minutes",
        ],
      },
      {
        org: "simpleenergy",
        points: ["Launched an eCommerce product line that grew customer adoption 20x"],
      },
    ],
    links: [
      { label: "sixtyfour-demos", url: gh("sixtyfour-ai/sixtyfour-demos") },
      { label: "newrelic-quickstarts", url: gh("newrelic/newrelic-quickstarts") },
      { label: "New Relic Instant Observability", url: "https://newrelic.com/instant-observability" },
    ],
  },

  "data-analysis": {
    summary:
      "Using usage data and user research to decide what to build and to check whether it worked.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Measured growth by MRR, credit consumption and time-to-value",
        ],
      },
      {
        org: "apollo",
        points: [
          "Ran 60 user interviews and surveys (Double Diamond) that shaped the roadmap",
        ],
      },
      {
        org: "deepgram",
        points: ["Tracked docs CSAT, which rose above 90% after the docs relaunch"],
      },
    ],
    links: [
      { label: "labelparse", url: gh("jpvajda/labelparse") },
      { label: "languageparse", url: gh("jpvajda/languageparse") },
      { label: "braintrust-demo (AI evals)", url: gh("jpvajda/braintrust-demo") },
      { label: "arize-ai-demo", url: gh("jpvajda/arize-ai-demo") },
    ],
  },

  "developer-community": {
    summary: "Starting developer communities from nothing and growing them.",
    work: [
      {
        org: "deepgram",
        points: ["Launched the Deepgram developer community and grew it to 7,000 members"],
      },
      {
        org: "jumpcloud",
        points: ["Started the developer community from scratch and set up community management"],
      },
    ],
    links: [{ label: "deepgram/community", url: gh("deepgram/community") }],
  },

  "technical-documentation": {
    summary:
      "Writing and running docs as a product: information architecture, quickstarts and API references.",
    work: [
      {
        org: "deepgram",
        points: ["Launched new developer docs that raised CSAT above 90%"],
      },
      {
        org: "newrelic",
        points: [
          "Launched the open-source docs ecosystem for the observability platform",
          "180+ merged PRs across the developer and docs sites",
        ],
      },
      {
        org: "ethopass",
        points: ["Built the developer documentation site and set docs standards"],
      },
      {
        org: "jumpcloud",
        points: ["Created the API documentation"],
      },
    ],
    links: [
      { label: "Deepgram docs", url: "https://developers.deepgram.com" },
      { label: "Sixtyfour docs", url: "https://docs.sixtyfour.ai" },
      { label: "newrelic/docs-website", url: gh("newrelic/docs-website") },
      { label: "newrelic/developer-website", url: gh("newrelic/developer-website") },
    ],
  },

  "api-development": {
    summary: "Running APIs as products, from the spec through to the SDKs that call them.",
    work: [
      {
        org: "deepgram",
        points: [
          "Set up an internal API spec process that shortened dev cycles",
          "Grew API usage past 1B calls",
        ],
      },
      {
        org: "jumpcloud",
        points: [
          "Introduced an API-first strategy across RADIUS, SAMBA, LDAP and SSO",
        ],
      },
      {
        org: "sendgrid",
        points: ["Shipped new API features and optimized the mail pipeline"],
      },
    ],
    links: [
      { label: "deepgram-api-specs", url: gh("deepgram/deepgram-api-specs") },
      { label: "starter-contracts", url: gh("deepgram/starter-contracts") },
    ],
  },

  strategy: {
    summary: "Setting product strategy and OKRs, and keeping engineering teams aligned to them.",
    work: [
      {
        org: "apollo",
        points: [
          "Set strategy and quarterly OKRs for the Apollo Client ecosystem across 3 teams",
          "Led the open-source growth strategy, which grew adoption 40%",
        ],
      },
      {
        org: "newrelic",
        points: ["Set and ran the strategy for the developer enablement platform"],
      },
      {
        org: "ethopass",
        points: ["Created the product strategy, roadmap and backlog process"],
      },
      {
        org: "simpleenergy",
        points: ["Directed strategy for the eCommerce Marketplace and Engagement Platform"],
      },
    ],
    links: [
      { label: "Apollo blog posts", url: "https://www.apollographql.com/blog/author/jpvajda" },
    ],
  },

  /* ---------- Skills ---------- */
  "javascript-typescript": {
    summary: "My main languages, for SDKs, demo apps, sites and CLIs.",
    work: [
      {
        org: "deepgram",
        points: ["Contributed to the JavaScript SDK and the Node / Next.js starter apps"],
      },
      {
        org: "apollo",
        points: ["27 merged PRs to Apollo Client"],
      },
      {
        org: "personal",
        points: [
          "downfolio: a TypeScript CLI that generates resumes with AI",
          "This site: React, Vite and Tailwind",
        ],
      },
    ],
    links: [
      { label: "deepgram-js-sdk", url: gh("deepgram/deepgram-js-sdk") },
      { label: "apollo-client", url: gh("apollographql/apollo-client") },
      { label: "downfolio", url: gh("jpvajda/downfolio") },
      { label: "portfolio", url: gh("jpvajda/portfolio") },
    ],
  },

  python: {
    summary: "SDKs, Flask starter apps and AI eval projects.",
    work: [
      {
        org: "deepgram",
        points: [
          "29 merged PRs to the Python SDK",
          "Contributed to the Flask starter apps for transcription, TTS and voice agents",
        ],
      },
      {
        org: "jumpcloud",
        points: ["Shipped the Python API client"],
      },
      {
        org: "personal",
        points: ["AI eval and observability demos with Braintrust, Pydantic Logfire and Arize"],
      },
    ],
    links: [
      { label: "deepgram-python-sdk", url: gh("deepgram/deepgram-python-sdk") },
      { label: "flask-voice-agent", url: gh("deepgram-starters/flask-voice-agent") },
      { label: "jcapi-python", url: gh("TheJumpCloud/jcapi-python") },
      { label: "pydantic-demo", url: gh("jpvajda/pydantic-demo") },
    ],
  },

  dotnet: {
    summary: "Built and maintained Deepgram's .NET SDK and its C# starter apps.",
    work: [
      {
        org: "deepgram",
        points: [
          "13 merged PRs to the .NET SDK",
          "Contributed to the C# starter apps",
        ],
      },
    ],
    links: [
      { label: "deepgram-dotnet-sdk", url: gh("deepgram/deepgram-dotnet-sdk") },
      { label: "csharp-live-text-to-speech", url: gh("deepgram-starters/csharp-live-text-to-speech") },
    ],
  },

  go: {
    summary: "Go SDKs at two companies.",
    work: [
      {
        org: "deepgram",
        points: ["16 merged PRs to the Go SDK, plus the Go starter apps"],
      },
      {
        org: "jumpcloud",
        points: ["Shipped the Go API client"],
      },
    ],
    links: [
      { label: "deepgram-go-sdk", url: gh("deepgram/deepgram-go-sdk") },
      { label: "go-live-text-to-speech", url: gh("deepgram-starters/go-live-text-to-speech") },
      { label: "jcapi-go", url: gh("TheJumpCloud/jcapi-go") },
    ],
  },

  "api-design": {
    summary: "Spec-first APIs: OpenAPI and AsyncAPI as the source of truth for docs, SDKs and apps.",
    work: [
      {
        org: "deepgram",
        points: [
          "Introduced an API spec process that made APIs more consistent across teams",
          "Built starter apps generated from API specs and interface contracts",
        ],
      },
      {
        org: "jumpcloud",
        points: ["Set the API-first product strategy"],
      },
    ],
    links: [
      { label: "deepgram-api-specs", url: gh("deepgram/deepgram-api-specs") },
      { label: "starter-contracts", url: gh("deepgram/starter-contracts") },
    ],
  },

  "mcp-design": {
    summary: "Designing MCP servers, tools and skills that let agents use a product.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Shipped MCP integrations and agent experiences that helped double MRR",
          "Contributed to Sixtyfour's agent skills repo",
        ],
      },
      {
        org: "personal",
        points: [
          "MCP tools calling third-party APIs through OAuth (Keycard)",
          "Experiments with Web MCP",
        ],
      },
    ],
    links: [
      { label: "sixtyfour-ai/skills", url: gh("sixtyfour-ai/skills") },
      { label: "keycard-mcp-demo", url: gh("jpvajda/keycard-mcp-demo") },
      { label: "web-mcp-learning", url: gh("jpvajda/web-mcp-learning") },
    ],
  },

  "sdk-development": {
    summary: "Shipped SDKs in 6 languages across two companies.",
    work: [
      {
        org: "deepgram",
        points: [
          "Developed SDKs in Python, JavaScript, Go and .NET, plus contributions to the Rust SDK",
          "Managed a team of 4 engineers",
        ],
      },
      {
        org: "jumpcloud",
        points: ["Developed API clients in Go, Java, Python, Ruby and JavaScript"],
      },
    ],
    links: [
      { label: "deepgram-python-sdk", url: gh("deepgram/deepgram-python-sdk") },
      { label: "deepgram-rust-sdk", url: gh("deepgram/deepgram-rust-sdk") },
      { label: "jcapi-ruby", url: gh("TheJumpCloud/jcapi-ruby") },
      { label: "jcapi-java", url: gh("TheJumpCloud/jcapi-java") },
    ],
  },

  "prompt-context-engineering": {
    summary: "Giving models the right context through skills, templates and evals.",
    work: [
      {
        org: "sixtyfour",
        points: ["Built agent experiences and skills that give agents product context"],
      },
      {
        org: "personal",
        points: [
          "downfolio: generates tailored resumes from markdown templates",
          "Eval projects to measure prompt quality (Braintrust, Pydantic Logfire)",
          "Analyzed a podcast transcript with Deepgram and ChatGPT",
        ],
      },
    ],
    links: [
      { label: "sixtyfour-ai/skills", url: gh("sixtyfour-ai/skills") },
      { label: "downfolio", url: gh("jpvajda/downfolio") },
      { label: "braintrust-demo", url: gh("jpvajda/braintrust-demo") },
      { label: "how-we-broke-devrel", url: gh("jpvajda/how-we-broke-devrel") },
    ],
  },

  "agentic-coding": {
    summary: "AI agents as part of everyday engineering, with the same code review standards.",
    work: [
      {
        org: "sixtyfour",
        points: ["Shipped features 10x faster with AI-assisted development and code review"],
      },
      {
        org: "deepgram",
        points: ["Added agentic workflows to the team process, delivering SDKs and demos 10x faster"],
      },
      {
        org: "personal",
        points: ["Built this portfolio with coding agents"],
      },
    ],
    links: [
      { label: "portfolio", url: gh("jpvajda/portfolio") },
      { label: "excelsior-site", url: gh("jpvajda/excelsior-site") },
      { label: "temporal-learning", url: gh("jpvajda/temporal-learning") },
    ],
  },

  cybersecurity: {
    summary: "Identity, authentication and abuse prevention, from directory services to agent credentials.",
    work: [
      {
        org: "jumpcloud",
        points: [
          "Shipped Samba auth, stronger MFA, User/System Groups and 15+ SSO connectors",
          "Expanded RADIUS, LDAP and SSO capabilities",
        ],
      },
      {
        org: "ethopass",
        points: ["Defined use cases and requirements for an authentication platform"],
      },
      {
        org: "sendgrid",
        points: ["Shipped spam detection that cut abuse complaints"],
      },
    ],
    links: [
      { label: "keycard-demo (agent identity)", url: gh("jpvajda/keycard-demo") },
      { label: "niobium-demo (FHE)", url: gh("jpvajda/niobium-demo") },
    ],
  },

  "open-source-advocacy": {
    summary: "Contributor, maintainer and strategist across dozens of public repos.",
    work: [
      {
        org: "newrelic",
        points: [
          "Contributed code to 50 open-source repos",
          "37 merged PRs to the New Relic open-source site",
        ],
      },
      {
        org: "apollo",
        points: ["Led OSS growth strategy for iOS, Kotlin and Web clients (+40% adoption)"],
      },
      {
        org: "deepgram",
        points: ["Contributed to Deepgram's open-source repo template"],
      },
    ],
    links: [
      { label: "newrelic/opensource-website", url: gh("newrelic/opensource-website") },
      { label: "apollo-kotlin", url: gh("apollographql/apollo-kotlin") },
      { label: "apollo-ios", url: gh("apollographql/apollo-ios") },
      { label: "deepgram/oss-repo-template", url: gh("deepgram/oss-repo-template") },
    ],
  },

  "ui-ux-design": {
    summary: "Interfaces that let users do it themselves, without help from a developer.",
    work: [
      {
        org: "sendgrid",
        points: ["Built the Email Template Engine so 50,000 non-technical users could create emails on their own"],
      },
      {
        org: "sixtyfour",
        points: ["Designed the onboarding flow, cutting time-to-value by 15 minutes"],
      },
      {
        org: "ethopass",
        points: ["Built ethopass.com"],
      },
      {
        org: "personal",
        points: ["Designed this site and the Excelsior site"],
      },
    ],
    links: [
      { label: "excelsior-site", url: gh("jpvajda/excelsior-site") },
      { label: "storybook-chromatic-test-app", url: gh("jpvajda/storybook-chromatic-test-app") },
      { label: "portfolio", url: gh("jpvajda/portfolio") },
    ],
  },
};
