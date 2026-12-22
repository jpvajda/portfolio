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
      "14 years of product leadership across 8 companies, from SendGrid to Sixtyfour. First product hire at Ethopass and Sixtyfour.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Built the PLG motion as the first product hire: acquisition funnel, onboarding and expansion loops",
          "Doubled MRR in 6 months and increased monthly credit consumption 5x",
          "Cut time-to-value by 15 minutes, reducing early user drop-off",
          "Shipped features 10x faster with AI-assisted development, keeping code review standards",
          "Mentored early-career engineers on technical judgment and aligning execution with product strategy",
        ],
      },
      {
        org: "deepgram",
        points: [
          "Owned developer experience end to end for the voice AI platform, growing API usage past 1B calls",
          "Set up an internal API spec process that shortened product development cycles",
          "Managed a team of 4 engineers shipping SDKs in 4 languages",
          "Launched new docs (CSAT above 90%) and a developer community of 7,000 members",
        ],
      },
      {
        org: "apollo",
        points: [
          "Set product strategy and quarterly OKRs for the iOS, Kotlin and Web clients across 3 engineering teams",
          "Grew open-source adoption 40%",
          "Ran 60 user interviews and surveys (Double Diamond) to prioritize the roadmap",
        ],
      },
      {
        org: "newrelic",
        points: [
          "Developed and executed product strategy for the developer enablement platform",
          "Launched open-source docs and observability quickstarts that get thousands of developers monitoring in under 10 minutes",
        ],
      },
      {
        org: "ethopass",
        points: [
          "First product hire: built the roadmap, backlog and agile sprint process",
          "Defined customer use cases and requirements for the authentication platform",
          "Built the Ethopass marketing site and the developer docs site",
        ],
      },
      {
        org: "jumpcloud",
        points: [
          "Introduced an API-first strategy across RADIUS, SAMBA, LDAP and SSO",
          "Shipped User/System Groups, Samba Server Authentication, enhanced MFA and 15+ SSO connectors",
          "Developed SDKs in 5 languages",
        ],
      },
      {
        org: "simpleenergy",
        points: [
          "Launched the eCommerce product line, driving 20x customer adoption growth",
          "Built a Shopify marketplace that sold $800K in its first 3 months",
          "Patented an Energy Rebate Engine that cut rebate processing from 6 weeks to real time",
          "Managed a team of 6 engineers",
        ],
      },
      {
        org: "sendgrid",
        points: [
          "Built the Email Template Engine, used by 50,000 non-technical users to create transactional emails",
          "Shipped API features and spam detection that reduced abuse complaints and improved sender reputation",
          "Optimized the mail pipeline, increasing throughput and lowering infrastructure costs",
        ],
      },
    ],
    links: [
      { label: "Patent US 20210342877", url: "https://patents.google.com/patent/US20210342877A1/en" },
      { label: "Deepgram docs", url: "https://developers.deepgram.com" },
      { label: "Sixtyfour docs", url: "https://docs.sixtyfour.ai" },
      { label: "newrelic-quickstarts", url: gh("newrelic/newrelic-quickstarts") },
      { label: "Apollo blog posts", url: "https://www.apollographql.com/blog/author/jpvajda" },
    ],
  },

  "developer-relations": {
    summary:
      "Building the demos, SDKs, docs and community that get developers to a first API call, at 7 developer-focused companies.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Drove adoption with agent experiences, MCP integrations, API improvements, docs and technical demos, helping double MRR in 6 months",
          "Cut time-to-value by 15 minutes with a better onboarding flow",
        ],
      },
      {
        org: "deepgram",
        points: [
          "Owned developer experience end to end, with usage passing 1B API calls",
          "Built 50 demo apps for real-world use cases that drove API adoption",
          "Developed SDKs in 4 languages and launched docs that raised CSAT above 90%",
          "Launched the developer community and grew it to 7,000 members",
        ],
      },
      {
        org: "apollo",
        points: [
          "Led open-source growth for the iOS, Kotlin and Web clients, growing adoption 40%",
          "Ran 60 user interviews and surveys to find developer friction points, then drove fixes across the platform",
          "Wrote technical blogs on Apollo Client and contributed code to 15 open-source repos",
        ],
      },
      {
        org: "newrelic",
        points: [
          "Launched the open-source docs ecosystem and observability quickstarts, getting thousands of developers monitoring in under 10 minutes",
          "Contributed code to 50 open-source repos",
        ],
      },
      {
        org: "jumpcloud",
        points: [
          "Created the API documentation and started the developer community from scratch",
          "Developed SDKs in 5 languages",
        ],
      },
      {
        org: "ethopass",
        points: ["Built the developer documentation site for the authentication platform"],
      },
      {
        org: "sendgrid",
        points: ["Wrote technical blogs to promote SendGrid features and API releases"],
      },
    ],
    links: [
      { label: "sixtyfour-demos", url: gh("sixtyfour-ai/sixtyfour-demos") },
      { label: "sixtyfour-ai/notebooks", url: gh("sixtyfour-ai/notebooks") },
      { label: "sixtyfour-ai/skills", url: gh("sixtyfour-ai/skills") },
      { label: "deepgram-starters", url: gh("deepgram-starters") },
      { label: "deepgram-demos-flux-agent", url: gh("deepgram-devs/deepgram-demos-flux-agent") },
      { label: "deepgram/community", url: gh("deepgram/community") },
      { label: "Apollo blog posts", url: "https://www.apollographql.com/blog/author/jpvajda" },
      { label: "newrelic/developer-website", url: gh("newrelic/developer-website") },
    ],
  },

  "plg-growth": {
    summary:
      "Designing the funnels, onboarding, docs and demos that turn developers into users and users into paying customers.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Built the acquisition funnel, onboarding flow and expansion loops as the first product hire",
          "Doubled MRR in 6 months and grew monthly credit consumption 5x",
          "Cut time-to-value by 15 minutes, reducing early drop-off",
        ],
      },
      {
        org: "deepgram",
        points: [
          "Grew API usage past 1B calls through docs, SDKs and a 7,000-member community",
          "Built 50 demo apps that directly contributed to API adoption",
        ],
      },
      {
        org: "apollo",
        points: ["Led the open-source growth strategy that grew client adoption 40%"],
      },
      {
        org: "newrelic",
        points: [
          "Shipped observability quickstarts that set up monitoring in under 10 minutes",
        ],
      },
      {
        org: "jumpcloud",
        points: ["Set an API-first strategy to grow API adoption"],
      },
      {
        org: "simpleenergy",
        points: ["Launched an eCommerce product line that grew customer adoption 20x"],
      },
      {
        org: "sendgrid",
        points: [
          "Built the Email Template Engine so 50,000 non-technical users could self-serve",
        ],
      },
    ],
    links: [
      { label: "sixtyfour-demos", url: gh("sixtyfour-ai/sixtyfour-demos") },
      { label: "deepgram-starters", url: gh("deepgram-starters") },
      { label: "newrelic-quickstarts", url: gh("newrelic/newrelic-quickstarts") },
      { label: "New Relic Instant Observability", url: "https://newrelic.com/instant-observability" },
    ],
  },
  "data-analysis": {
    summary:
      "Using usage data, revenue metrics and user research to decide what to build and to check whether it worked.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Measured growth by MRR, credit consumption and time-to-value, and acted on early drop-off",
          "Used agent tracing and observability to improve agent behavior",
        ],
      },
      {
        org: "deepgram",
        points: [
          "Tracked docs CSAT, which rose above 90% after the docs relaunch",
          "Tracked API usage growth past 1B calls",
        ],
      },
      {
        org: "apollo",
        points: [
          "Ran 60 user interviews and surveys (Double Diamond) that shaped the roadmap",
          "Set quarterly OKRs and tracked adoption growth of 40%",
        ],
      },
      {
        org: "simpleenergy",
        points: [
          "Measured marketplace results: $800K in sales in the first 3 months and 20x adoption growth",
        ],
      },
      {
        org: "sendgrid",
        points: [
          "Improved deliverability and sender reputation scores and cut abuse complaints",
          "Optimized mail pipeline throughput and infrastructure cost",
        ],
      },
      {
        org: "personal",
        points: [
          "braintrust-demo: learning project for Braintrust and AI evals",
          "arize-ai-demo: demo of using production signals to improve agents with Arize",
          "pydantic-demo: demo of Pydantic Logfire and AI evals",
        ],
      },
    ],
    links: [
      { label: "braintrust-demo (AI evals)", url: gh("jpvajda/braintrust-demo") },
      { label: "arize-ai-demo", url: gh("jpvajda/arize-ai-demo") },
      { label: "pydantic-demo (Logfire + evals)", url: gh("jpvajda/pydantic-demo") },
    ],
  },
  "developer-community": {
    summary: "Starting developer communities from nothing and growing them, in closed and open-source ecosystems.",
    work: [
      {
        org: "deepgram",
        points: ["Launched the Deepgram developer community and grew it to 7,000 members"],
      },
      {
        org: "apollo",
        points: [
          "Led open-source growth for the iOS, Kotlin and Web clients, growing adoption 40%",
          "Contributed code to 15 open-source repos",
        ],
      },
      {
        org: "jumpcloud",
        points: ["Started the developer community from scratch and set up community management"],
      },
    ],
    links: [
      { label: "deepgram/community", url: gh("deepgram/community") },
      { label: "apollo-client", url: gh("apollographql/apollo-client") },
    ],
  },
  "technical-documentation": {
    summary:
      "Writing and running docs as a product: information architecture, quickstarts, API references and technical blogs.",
    work: [
      {
        org: "sixtyfour",
        points: ["Shipped docs and technical demos as part of the adoption push that doubled MRR"],
      },
      {
        org: "deepgram",
        points: ["Launched new developer docs that raised CSAT above 90%"],
      },
      {
        org: "apollo",
        points: ["Wrote technical blogs on Apollo Client capabilities"],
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
      {
        org: "sendgrid",
        points: ["Wrote technical blogs to promote new features"],
      },
    ],
    links: [
      { label: "Deepgram docs", url: "https://developers.deepgram.com" },
      { label: "Sixtyfour docs", url: "https://docs.sixtyfour.ai" },
      { label: "Apollo docs", url: "https://www.apollographql.com/docs" },
      { label: "New Relic docs", url: "https://docs.newrelic.com/" },
      { label: "SendGrid docs", url: "https://www.twilio.com/docs/sendgrid" },
    ],
  },
  "api-development": {
    summary: "Running APIs as products, from the spec through to the SDKs that call them.",
    work: [
      {
        org: "sixtyfour",
        points: ["Shipped API improvements and MCP integrations that drove adoption"],
      },
      {
        org: "deepgram",
        points: [
          "Set up an internal API spec process that shortened dev cycles and made APIs consistent across teams",
          "Developed SDKs in 4 languages and grew API usage past 1B calls",
        ],
      },
      {
        org: "jumpcloud",
        points: [
          "Introduced an API-first strategy across RADIUS, SAMBA, LDAP and SSO",
          "Developed SDKs in 5 languages",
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
      { label: "deepgram-python-sdk", url: gh("deepgram/deepgram-python-sdk") },
      { label: "deepgram-js-sdk", url: gh("deepgram/deepgram-js-sdk") },
      { label: "deepgram-go-sdk", url: gh("deepgram/deepgram-go-sdk") },
      { label: "deepgram-dotnet-sdk", url: gh("deepgram/deepgram-dotnet-sdk") },
      { label: "jcapi-go", url: gh("TheJumpCloud/jcapi-go") },
    ],
  },
  strategy: {
    summary: "Setting product strategy and OKRs, and keeping engineering teams aligned to them.",
    work: [
      {
        org: "sixtyfour",
        points: ["Designed the PLG motion as the first product hire"],
      },
      {
        org: "deepgram",
        points: [
          "Owned developer experience end to end across docs, SDKs, demos and community",
          "Set up the internal API spec process used across teams",
        ],
      },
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
        org: "jumpcloud",
        points: ["Introduced the API-first product strategy"],
      },
      {
        org: "simpleenergy",
        points: ["Directed strategy for the eCommerce Marketplace and Engagement Platform"],
      },
    ],
    links: [],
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
          "excelsior-site: website for a PRT and somatic coaching practice",
        ],
      },
    ],
    links: [
      { label: "deepgram-js-sdk", url: gh("deepgram/deepgram-js-sdk") },
      { label: "apollo-client", url: gh("apollographql/apollo-client") },
      { label: "downfolio", url: gh("jpvajda/downfolio") },
      { label: "excelsior-site", url: gh("jpvajda/excelsior-site") },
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
      { label: "deepgram-js-sdk", url: gh("deepgram/deepgram-js-sdk") },
      { label: "deepgram-go-sdk", url: gh("deepgram/deepgram-go-sdk") },
      { label: "deepgram-dotnet-sdk", url: gh("deepgram/deepgram-dotnet-sdk") },
      { label: "deepgram-rust-sdk", url: gh("deepgram/deepgram-rust-sdk") },
      { label: "jcapi-ruby", url: gh("TheJumpCloud/jcapi-ruby") },
      { label: "jcapi-java", url: gh("TheJumpCloud/jcapi-java") },
    ],
  },

  "prompt-context-engineering": {
    summary: "Giving models the right context through skills, agent workflows and observability.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Built agent experiences and skills that give agents product context",
          "Used agent tracing and observability to improve agent behavior",
        ],
      },
      {
        org: "deepgram",
        points: [
          "Brought AI-assisted development workflows into the team's engineering process",
          "Used them to deliver SDKs and starter apps 10x faster",
          "Applied them across the SDKs, the starter apps and 50 demo applications",
        ],
      },
    ],
    links: [
      { label: "sixtyfour-ai/skills", url: gh("sixtyfour-ai/skills") },
      { label: "deepgram-starters", url: gh("deepgram-starters") },
      { label: "deepgram-python-sdk", url: gh("deepgram/deepgram-python-sdk") },
      { label: "deepgram-js-sdk", url: gh("deepgram/deepgram-js-sdk") },
    ],
  },

  "agentic-coding": {
    summary: "AI agents as part of everyday engineering, with the same code review standards.",
    work: [
      {
        org: "sixtyfour",
        points: [
          "Shipped features 10x faster with AI-assisted development and code review",
          "Committed over 100 PRs to production",
        ],
      },
      {
        org: "deepgram",
        points: ["Added agentic workflows to the team process, delivering SDKs and demos 10x faster"],
      },
      {
        org: "personal",
        points: [
          "Built this portfolio with coding agents",
          "excelsior-site: website for a PRT and somatic coaching practice",
          "temporal-learning: learning project for Temporal",
        ],
      },
    ],
    links: [
      { label: "deepgram-starters", url: gh("deepgram-starters") },
      { label: "deepgram-python-sdk", url: gh("deepgram/deepgram-python-sdk") },
      { label: "deepgram-js-sdk", url: gh("deepgram/deepgram-js-sdk") },
      { label: "deepgram-go-sdk", url: gh("deepgram/deepgram-go-sdk") },
      { label: "deepgram-dotnet-sdk", url: gh("deepgram/deepgram-dotnet-sdk") },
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
      {
        org: "personal",
        points: [
          "keycard-demo: demo of agent identity, per-tool-call credentials and action logs with Keycard",
          "niobium-demo: demo of computing on encrypted data with fully homomorphic encryption (Niobium)",
        ],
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
        points: [
          "Worked on Deepgram's open-source API specs, starter apps and SDKs",
          "Contributed to Deepgram's open-source repo template",
        ],
      },
    ],
    links: [
      { label: "newrelic/opensource-website", url: gh("newrelic/opensource-website") },
      { label: "apollo-kotlin", url: gh("apollographql/apollo-kotlin") },
      { label: "apollo-ios", url: gh("apollographql/apollo-ios") },
      { label: "deepgram-api-specs", url: gh("deepgram/deepgram-api-specs") },
      { label: "deepgram-starters", url: gh("deepgram-starters") },
      { label: "deepgram-python-sdk", url: gh("deepgram/deepgram-python-sdk") },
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
        org: "deepgram",
        points: [
          "Made it easier for developers to get started with the Deepgram Console, with sign-up and onboarding done in under 10 minutes",
        ],
      },
      {
        org: "ethopass",
        points: ["Built the Ethopass marketing site"],
      },
      {
        org: "personal",
        points: [
          "Designed this portfolio site",
          "excelsior-site: designed and built the website for a PRT and somatic coaching practice",
        ],
      },
    ],
    links: [
      { label: "excelsior-site", url: gh("jpvajda/excelsior-site") },
      { label: "sixtyfour.ai", url: "https://www.sixtyfour.ai/" },
      { label: "Deepgram Console", url: "https://console.deepgram.com/" },
      { label: "SendGrid dynamic email templates", url: "https://www.twilio.com/en-us/products/email-api/dynamic-email-templates" },
      { label: "portfolio", url: gh("jpvajda/portfolio") },
    ],
  },
};
