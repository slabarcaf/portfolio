// All copy and data for the site lives here. Layout and behavior are in app.js —
// editing this file should never require touching anything else.
//
// Strings starting with "TODO" render with a dashed "draft" outline so gaps are
// visible in preview. Search this file for TODO before deploying.

// Real photos (assets/photos, resized and stripped of metadata). `pos` is the CSS
// object-position used when a frame crops the photo; `logo: true` shows the whole image on white.
const PHOTOS = {
  agora: { src: "/assets/photos/agora-festival.jpg", alt: "Aerial view of an Agora Medios festival at night, crowd around the stage" },
  presenting: { src: "/assets/photos/haas-presenting.jpg", alt: "Santiago presenting a consulting project at Berkeley Haas", pos: "28% 55%" },
  haasSign: { src: "/assets/photos/haas-sign.jpg", alt: "Santiago by the Berkeley Haas sign", pos: "40% 50%" },
  golf: { src: "/assets/photos/golf-2002.jpg", alt: "Santiago as a kid practicing his putting at home, 2002", pos: "50% 15%" },
  mountainBike: { src: "/assets/photos/mountain-bike.jpg", alt: "Santiago with his mountain bike on a ridge, green mountains behind", pos: "50% 40%" },
  btgLogo: { src: "/assets/photos/btg-logo.png", alt: "BTG Pactual logo", logo: true },
  haasLogo: { src: "/assets/photos/haas-logo.png", alt: "UC Berkeley Haas logo", logo: true, bg: "#15284b" },
  consorcioLogo: { src: "/assets/photos/consorcio-logo.png", alt: "Consorcio logo", logo: true },
  xepelinLogo: { src: "/assets/photos/xepelin-logo.png", alt: "Xepelin logo", logo: true, bg: "#f5f9ff" },
  horseback: { src: "/assets/photos/horseback.jpg", alt: "Riding horses across a ridge in southern Chile, mountains and a lake behind" },
};

window.CONTENT = {
  version: "0.1.0",

  name: "Santiago Labarca",
  photo: "/assets/photo.jpg",

  // Each version of the page is reached through an opaque key in the path (/k7q2), so the
  // lens names never show up in links. "/" (or an unknown key) is the default version.
  // To rotate a link, change its key here; vercel.json already sends any one-segment path
  // to index.html.
  lensKeys: { k7q2: "ops", m3xd: "strategy", f9tw: "founder", d4ph: "deployment" },

  // Lenses change the eyebrow, the third bio line (lens.line2), which journey stop starts open, and the
  // order of the "all the numbers" table (theme ids). Bio parts: plain strings, or { w, tip }
  // for a highlighted phrase that shows `tip` on hover/tap.
  lenses: {
    default: {
      eyebrow: "Santiago → Mexico City → Berkeley",
      line2: ["At a B2B lender, I helped grow the portfolio from ", { w: "$84M to $267M", tip: "Xepelin, 2021–2025. Built the portfolio team and expanded it from Chile into Mexico." }, ", then led Partnerships."],
      focus: null,
      order: null,
    },
    ops: {
      eyebrow: "Strategy & operations · Berkeley Haas MBA ’27",
      line2: ["Turned a fintech's partnerships into ", { w: "4× monthly users", tip: "Xepelin: API integrations and a self-serve partner portal; net revenue $500K → $1.25M." }, " and merged ", { w: "three teams into one", tip: "One 8-person org serving banks and SMB lenders, with 30% less overhead." }, "."],
      focus: "xepelin",
      order: ["product", "ownership", "data", "strategy", "ai"],
    },
    strategy: {
      eyebrow: "Strategy · Berkeley Haas MBA ’27",
      line2: ["Sized ", { w: "$10M a year", tip: "Sports & Entertainment Advisors: incremental revenue potential from pricing and inventory for a client moving into an arena 3× the size." }, " in an arena move and an ", { w: "$800M market", tip: "Grupo Consorcio: a mortgage product for state-subsidized housing, presented to the board." }, " for a bank."],
      focus: "sea",
      order: ["strategy", "data", "product", "ownership", "ai"],
    },
    founder: {
      eyebrow: "Founder, operator, builder",
      line2: ["Co-founded a ", { w: "~$1M festival company", tip: "Agora Medios: music festivals for students across Chile, run as COO while in college. 80%+ of its segment." }, " in college, then built a fintech's ", { w: "team in Mexico", tip: "Xepelin: built a three-person portfolio team and expanded operations into Mexico." }, "."],
      focus: "agora",
      order: ["ownership", "ai", "product", "strategy", "data"],
    },
    deployment: {
      eyebrow: "Strategy & AI deployment · Berkeley Haas MBA ’27",
      line2: ["Turned a fintech's partnerships into ", { w: "4× monthly users", tip: "Xepelin: API integrations and a self-serve partner portal; net revenue $500K → $1.25M." }, ", then moved into ", { w: "AI agents people can trust", tip: "Sydney: every action is checked against what actually happened before the agent says “done”. Controls, not reminders." }, "."],
      focus: "sea",
      order: ["ai", "product", "ownership", "data", "strategy"],
    },
  },
  bio: {
    // The intro is four lines: line1, line2, the lens's own line (lens.line2), then line3.
    line1: ["Strategy and operations, from ", { w: "Santiago, Chile", tip: "Universidad de Chile, B.S. Business Administration with Distinction." }, ", now at ", { w: "Berkeley Haas", tip: "MBA ’27 on a merit scholarship. Co-president of the Haas Golf Club." }, "."],
    line2: ["Six years turning analysis into execution in fintech, banking and sports consulting, ", { w: "bilingual", tip: "Native Spanish, fluent English. Worked in Chile, Mexico and the US." }, " across Chile, Mexico and the US."],
    line3: ["I started with a ", { w: "festival company", tip: "Agora Medios: music festivals for students across Chile. Co-founded with two classmates; ~$1M a year in revenue and 80%+ of its segment." }, " in college. Now I build the ", { w: "AI tools", tip: "Like Sydney, an assistant that lives in Telegram and files my tasks, calendar and email." }, " I run my work on."],
  },

  // Photo strip under the intro. Slots still labeled "TODO photo:" are skipped.
  strip: [PHOTOS.agora, PHOTOS.golf, PHOTOS.haasSign, PHOTOS.mountainBike, PHOTOS.horseback, PHOTOS.presenting],

  // The journey: one stop per screen, newest first (like a CV). `companies` pull in the matching results
  // (shown under "Open the story"); a lens's `focus` matches the first company id.
  journey: [
    {
      companies: ["sea", "s3", "personal"], years: "2025–2027", place: "Berkeley & San Francisco",
      org: "Berkeley Haas MBA", role: null,
      metric: null, label: null,
      line: "MBA at Haas, where I'm a course reader and co-president of the Golf Club. Alongside it: pricing and revenue consulting at Sports & Entertainment Advisors, leading a Social Sector Solutions team for a 10,000-home community, and building Sydney.",
      // "Open the story" order for this stop; the renewal-risk model stays in the numbers table only.
      story: ["haas-roles", "sea-arena", "s3-lead", "sea-ai", "sydney"],
      photo: [PHOTOS.haasLogo, PHOTOS.presenting],
    },
    {
      companies: ["xepelin"], years: "2021–2025", place: "Santiago → Mexico City",
      org: "Xepelin", role: "Portfolio Associate → Lead → Partnerships Lead",
      metric: "$84M → $267M", label: "portfolio, while I was on the portfolio team",
      line: [
        "Two seats at a B2B lender. First in portfolio strategy, owning the health of the loan book as we grew from Chile into Mexico: default models, provisions, and where to grow.",
        "Then leading Partnerships, taking our lending beyond our own platform through API integrations, brokers and lending-as-a-service.",
      ],
      photo: PHOTOS.xepelinLogo,
    },
    {
      companies: ["consorcio"], years: "2020–2021", place: "Santiago, Chile",
      org: "Grupo Consorcio", role: "Internal Consultant",
      metric: "$800M", label: "a year in new addressable market",
      line: "Designed a mortgage for state-subsidized housing and took it to the board. Then launched Chile's first instant digital mortgage pre-approval.",
      photo: PHOTOS.consorcioLogo,
    },
    {
      companies: ["btg"], years: "2019", place: "Santiago, Chile",
      org: "BTG Pactual", role: "Real Estate Intern",
      metric: null, label: null,
      line: "Built a valuation model to set return thresholds for real estate investments.",
      photo: PHOTOS.btgLogo,
    },
    {
      companies: ["agora"], years: "2014–2019", place: "Santiago, Chile",
      org: "Agora Medios", role: "Co-founder & COO",
      metric: "~$1M", label: "annual revenue · 80%+ of its segment",
      line: "Started a music-festival company for students with two classmates, and ran it until I graduated.",
      photo: PHOTOS.agora,
    },
  ],

  // Theme ids order the "all the numbers" table per lens. Each result has one.
  themes: ["strategy", "product", "data", "ownership", "ai"],

  // Newest first — this is the order of the company view.
  companies: [
    {
      id: "haas",
      name: "Berkeley Haas",
      place: "Berkeley, US",
      context: "MBA program, UC Berkeley's Haas School of Business.",
      roles: [{ title: "MBA candidate · course reader · Golf Club co-president", period: "2025–2027" }],
    },
    {
      id: "sea",
      name: "Sports & Entertainment Advisors",
      place: "San Francisco, US",
      context: "Sports consulting firm focused on ticketing and revenue optimization for professional teams, leagues and event properties.",
      roles: [{ title: "Consulting Intern, Strategy & Business Operations", period: "2026" }],
    },
    {
      id: "s3",
      name: "Berkeley Haas — Social Sector Solutions",
      place: "Bay Area, US",
      context: "Student consulting engagement, coached by McKinsey.",
      roles: [{ title: "Consulting Team Lead", period: "2026" }],
    },
    {
      id: "xepelin",
      name: "Xepelin",
      place: "Santiago, Chile · Mexico City, Mexico",
      context: "LatAm B2B lending fintech specialized in supply chain finance; $111M Series B backed by Kaszek, DST, PayPal and Avenir. I joined after its $30M Series A and stayed through the Series B.",
      roles: [
        { title: "Partnerships Lead", period: "2024–2025" },
        { title: "Portfolio Lead", period: "2022–2024" },
        { title: "Portfolio Associate", period: "2021–2022" },
      ],
      stages: [
        { id: "partnerships", label: "Partnerships Lead · 2024–2025" },
        { id: "portfolio", label: "Portfolio Associate → Lead · 2021–2024" },
      ],
    },
    {
      id: "consorcio",
      name: "Grupo Consorcio",
      place: "Santiago, Chile",
      context: "Insurance and banking group with over $20B in consolidated assets and a $5.4B loan portfolio.",
      roles: [
        { title: "Sr. Internal Consultant", period: "2021" },
        { title: "Internal Consultant", period: "2020" },
      ],
    },
    {
      id: "btg",
      name: "BTG Pactual",
      place: "Santiago, Chile",
      context: "Latin American investment bank — Asset Management, Real Estate.",
      roles: [{ title: "Real Estate Intern", period: "2019" }],
    },
    {
      id: "agora",
      name: "Agora Medios",
      place: "Chile",
      context: "Music festivals for school and university students across Chile, founded with two classmates.",
      roles: [{ title: "Co-founder & COO", period: "2014–2019" }],
    },
    {
      id: "personal",
      name: "Independent projects",
      place: "Berkeley, US",
      context: "Software I design, build and run myself.",
      roles: [{ title: "Builder", period: "2026–present" }],
    },
  ],

  // Each result: big metric + one-line outcome; expanding shows the supporting detail.
  // `role` is the title held when it happened; `stage` only applies to companies with stages.
  results: [
    // Sports & Entertainment Advisors
    {
      id: "sea-arena", company: "sea", theme: "strategy", role: "Consulting Intern, Strategy & Business Operations",
      metric: "$10M",
      headline: "Pricing & inventory strategy for a client's move into a 3×-capacity arena",
      bullets: [
        "Sized ~$10M in incremental annual revenue potential (~100% growth)",
        "Sized the sales org to capture it: 2× headcount at flat payroll-to-revenue",
        "Funded it by rebuilding rep commissions around company revenue goals",
      ],
    },
    {
      company: "sea", theme: "data", role: "Consulting Intern, Strategy & Business Operations",
      metric: "40% / 60%",
      headline: "Automated renewal-risk model for a full season-ticket base",
      bullets: [
        "Scored every account for renewal risk automatically",
        "Drove campaign sequencing and outreach priority",
        "Focused rep effort on the ~40% of accounts carrying ~60% of renewal revenue",
      ],
    },
    {
      id: "sea-ai", company: "sea", theme: "ai", role: "Consulting Intern, Strategy & Business Operations",
      metric: "5 → 1",
      headline: "Built the firm's AI roadmap and shipped the top pick",
      bullets: [
        "Scored five recurring workflows on frequency, risk and value",
        "Shipped the top-ranked automation for client deliverable production",
        "Embedded it into new-hire onboarding",
      ],
    },

    // Haas: roles at school (first item in the Haas stop's story)
    {
      id: "haas-roles", company: "haas", theme: "ownership", role: "MBA candidate",
      metric: "At Haas",
      headline: "Course reader, S3 team lead, Golf Club co-president",
      bullets: [
        "Course reader for Introduction to Finance and Personal Finance Management",
        "Led a Social Sector Solutions consulting team, coached by McKinsey",
        "Co-president of the Haas Golf Club",
        "Fintech Club and Consulting Club; merit scholarship",
      ],
    },

    // Haas S3
    {
      id: "s3-lead", company: "s3", theme: "strategy", role: "Consulting Team Lead",
      metric: "Team lead",
      headline: "Operations improvement & digital transformation for a 10,000+ home senior community",
      bullets: [
        "Led the student consulting team for the community's administrative body",
        "Two processes in scope: assessment collections, and resale/escrow",
      ],
    },

    // Xepelin — Portfolio
    {
      company: "xepelin", stage: "portfolio", theme: "data", role: "Portfolio Lead",
      metric: "15% → 65%",
      headline: "Found the 15% of clients driving 65% of defaults",
      bullets: [
        "Built an invoice-level risk pricing and provisions system",
        "Analyzed payor payment patterns to deprioritize the riskiest clients",
        "Kept 90+ day delinquency below 1% while the portfolio grew",
        "Improved portfolio health and loss-adjusted unit economics",
      ],
    },
    {
      company: "xepelin", stage: "portfolio", theme: "data", role: "Portfolio Lead",
      metric: "Bi-weekly",
      headline: "Ran the C-level performance committee",
      bullets: [
        "Turned granular default data into risk tiers and action plans",
        "Aligned owners and OKRs; accelerated decisions on credit policy and customer prioritization",
      ],
    },
    {
      company: "xepelin", stage: "portfolio", theme: "ownership", role: "Portfolio Lead",
      metric: "3-person team",
      headline: "Built a portfolio team and took it to Mexico",
      bullets: [
        "Built and guided a three-person portfolio strategy team",
        "Expanded operations internationally into Mexico",
        "Portfolio grew from $84M to $267M",
      ],
    },

    // Xepelin — Partnerships
    {
      company: "xepelin", stage: "partnerships", theme: "product", role: "Partnerships Lead",
      metric: "4× MAU",
      headline: "Grew partner usage through API integrations and a self-serve portal",
      bullets: [
        "Launched API integrations and a self-serve customer/partner portal",
        "Standardized onboarding and adoption workflows to remove friction at scale",
      ],
    },
    {
      company: "xepelin", stage: "partnerships", theme: "product", role: "Partnerships Lead",
      metric: "+150%",
      headline: "Net revenue from $500K to $1.25M a year",
      bullets: [
        "Built a data-driven engine to diagnose funnel bottlenecks",
        "Shipped prioritized retention and acquisition fixes; tracked impact through cohort and churn analysis",
      ],
    },
    {
      company: "xepelin", stage: "partnerships", theme: "product", role: "Partnerships Lead",
      metric: "−40%",
      headline: "Time-to-active, with an end-to-end client playbook",
      bullets: [
        "Playbook from lead generation through contract close, onboarding and ongoing management",
        "Raised the self-serve rate and cut operations time by 25%",
      ],
    },
    {
      company: "xepelin", stage: "partnerships", theme: "ownership", role: "Partnerships Lead",
      metric: "−30%",
      headline: "Merged three siloed teams into one 8-person org",
      bullets: [
        "Serving banks and SMB finance institutions",
        "Redesigned workflows, roles and capacity planning; cut overhead 30%",
      ],
    },

    // Grupo Consorcio
    {
      company: "consorcio", theme: "strategy", role: "Internal Consultant",
      metric: "$800M",
      headline: "New mortgage product for state-subsidized housing",
      bullets: [
        "Modeled and introduced the product, expanding the addressable market by $800M a year",
        "Partnered with Product/Engineering, Risk and Legal",
        "Presented it directly to the board of directors",
      ],
    },
    {
      company: "consorcio", theme: "product", role: "Internal Consultant",
      metric: "2 days → instant",
      headline: "Chile's first digital mortgage pre-approval",
      bullets: [
        "Directed and executed the system end to end with design, product engineering and legal",
        "Approval time went from two days to instant results",
      ],
    },
    {
      company: "consorcio", theme: "ownership", role: "Sr. Internal Consultant",
      metric: "6 projects",
      headline: "Chaired a cross-entity steering committee of 8+ senior managers",
      bullets: [
        "Owned prioritization and trade-off calls across the bank's and insurer's real estate units",
        "Closed six cross-entity projects end to end",
      ],
    },

    // BTG Pactual
    {
      company: "btg", theme: "data", role: "Real Estate Intern",
      metric: "Cap rates",
      headline: "Real estate valuation model to set investment return thresholds",
      bullets: [
        "Built a data-driven valuation model",
        "Benchmarked regional and international cap rates",
        "Presented to senior leadership",
      ],
    },

    // Agora Medios
    {
      company: "agora", theme: "ownership", role: "Co-founder & COO",
      metric: "~$1M",
      headline: "Co-founded and ran a student music-festival company",
      bullets: [
        "Festivals for school and university students across Chile",
        "Reached ~$1M in annual revenue and 80%+ of its segment — while in college",
      ],
    },

    // Independent
    {
      id: "sydney", company: "personal", theme: "ai", role: "Builder",
      metric: "Live",
      headline: "Sydney: a multi-user AI assistant, built and run solo",
      bullets: [
        "Chat assistant + web app, running in production",
        "See “What I build” below for how it works",
      ],
      link: "#projects",
    },
  ],

  projects: [
    {
      name: "Sydney",
      kicker: "Personal AI assistant · running since 2026",
      brief: "An assistant that lives in a Telegram chat. You write to her like you'd tell a person, and she files the task with the date already set.",
      // The chat shown in the phone mock-up.
      chat: [
        { me: true, text: "pay the electricity bill friday" },
        { me: false, text: "Saved: Pay the electricity bill · Fri. I'll remind you that morning." },
        { me: true, text: "what's left for today?" },
        { me: false, text: "2 things: reply to Diego, book the court for Saturday." },
      ],
      stats: [
        { value: "2", label: "ways in: a chat and a web app, same data" },
        { value: "3", label: "integrations: tasks, Google Calendar + Gmail, Sheets" },
        { value: "EN / ES", label: "bilingual" },
      ],
      approach: {
        title: "How I made an AI agent prove its work before saying “done”",
        steps: [
          { label: "Problem", text: "The assistant sometimes said a task was done when it wasn't. One false “done” and people stop trusting it." },
          { label: "Diagnosis", text: "Stricter instructions to the AI failed three times. Instructions can ask; they can't enforce." },
          { label: "Fix", text: "Every reply is checked against what actually happened. An unverified claim is retried once, then replaced with an honest “I couldn't do that.”" },
          { label: "Result", text: "Users get the action or the truth, never a false confirmation. Controls, not reminders." },
        ],
      },
      stack: ["Node.js", "OpenAI GPT-5 mini", "MCP", "Next.js", "TypeScript", "Postgres", "Vercel"],
      links: [
        { label: "Live web app", href: "https://task-dashboard-six-snowy.vercel.app", note: "invite-only" },
        { label: "Assistant code", href: "https://github.com/slabarcaf/melissa-bot", note: "repo uses Sydney's first name" },
        { label: "Web app code", href: "https://github.com/slabarcaf/task-dashboard" },
      ],
    },
    {
      name: "Form auto-register bot",
      kicker: "Automation · weekly job",
      brief: "A weekly sign-up arrives by email as a brand-new Google Form. This bot finds it, fills it and submits it for me, and messages me if anything breaks.",
      stack: ["Node.js", "Playwright", "Gmail API", "Telegram"],
      links: [{ label: "Code is private — ask me for a walkthrough", href: null }],
    },
  ],

  // Off the clock: photo cards (placeholders until real photos) and the random-facts deck.
  offClock: [
    { photo: PHOTOS.golf, caption: "Golf: national overall champion in Chile, 2004 & 2006. Co-president of the Haas Golf Club." },
    { photo: PHOTOS.mountainBike, caption: "Raced the national mountain-bike championships. Still ride, and bike to work." },
    { photo: PHOTOS.horseback, caption: "Grew up around my family's farm in Chile. Still ride horses when I can." },
  ],
  facts: [
    "Robotics team in college: made it to the world championship in St. Louis, then coached the team for two years.",
    "Spent a month running a farm near Bergen, Norway: plums, cherries, apples and a quail operation.",
    "Home-brewed beer for two years, for friends and family gatherings.",
    "I've made five kinds of cheese, with milk from local farms.",
    "Lived with four friends in a house with a home gym, a climbing wall and a dog.",
    "Fourth of five siblings.",
    "Six months in Bordeaux, organizing château visits for the university wine club.",
    "My siblings and I made 300 bottles of wine from our family's own grapes.",
    "At least one live concert a month: Latin American rock, ’80s and ’90s rock, indie pop.",
    "I spearfish. Our crew has dived 5+ spots along the Chilean coast.",
    "At 18, I turned an abandoned Instagram account into a Russian-tourism page, grew it to 40K followers and sold it.",
    "Interned at a shipping company in Ipswich, UK, as the only non-Brit in town.",
    "Bought an ex-mining Toyota truck at auction at 20. I still drive that same red truck.",
    "Same hiking trip with my college friends every year since 2013.",
    "Built chapels and homes for small towns across Chile as the volunteer crew's logistics coordinator.",
    "Taught English to kids in La Pincoya, one of Santiago's most underserved neighborhoods.",
  ],

  about: {
    education: [
      { school: "UC Berkeley, Haas School of Business", degree: "MBA · merit-based scholarship", period: "2025–2027" },
      { school: "Universidad de Chile", degree: "B.S. Business Administration · with Distinction", period: "2014–2019" },
    ],
    links: [
      { label: "Email", href: "mailto:santiago.labarca@berkeley.edu" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/santiagolabarca/" },
      { label: "GitHub", href: "https://github.com/slabarcaf" },
    ],
  },

  // Voice assistant (the voice-agent project, embedded in an iframe).
  voice: {
    button: "Talk to my AI assistant",
    title: "My AI assistant",
    note: "It's an AI, not me. It answers from my résumé and stories, in English or Spanish.",
    hero: "Ask my AI about me",
    // A small toast (not a modal) once the visitor reaches the journey, once per visit.
    teaser: {
      title: "Rather ask than scroll?",
      text: "My AI assistant knows my résumé and stories. Ask it out loud, in English or Spanish.",
      cta: "Start talking",
      autoHideMs: 12000,
    },
    url: "https://voice-agent-three-sable.vercel.app/demo",
    engine: "managed", // "managed" (ElevenLabs) or "open" (open source); visitors can switch in the panel
  },
};
