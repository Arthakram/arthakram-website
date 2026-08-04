// All copy, names, figures and photography in this file come from two source
// documents supplied by the club:
//   - "Arthakram Brochure 2026.pdf"     (12 pp, image-based; read page by page)
//   - "Arthakram-Brand-Guidelines.pdf"  (10 pp, live text + vector logo)
// Nothing here is invented. Where the two sources disagree the discrepancy is
// noted in a comment and the more authoritative source is used.

export const CONTACT = {
  email: 'arthakram@rishihood.edu.in',
  university: 'Rishihood University',
  edition: '2026 Edition',
}

/**
 * Work-first navigation. Competition wins and mentors are recognition, not the
 * commercial proposition, so they come off the primary bar and stay in the
 * footer - a visitor deciding whether to hand us a mandate should reach work,
 * products and writing first.
 *
 * `top` is the hero section's own id - Home scrolls back to the fold rather
 * than to a section of its own.
 */
export const NAV = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'products', label: 'Products' },
  { id: 'insights', label: 'Insights' },
  { id: 'team', label: 'Team' },
]

/**
 * The hero states what the team does, not who it is. The brochure cover line
 * ("Turning classroom learnings into boardroom impact") is the club's own
 * slogan and still runs in the footer, but it cannot lead the page: an
 * organisation weighing a mandate reads "classroom" as coursework.
 *
 * `claim` replaced "This is Rishihood's execution powerhouse" - a claim the
 * portfolio has to make, not the copy. The three engagements named are the
 * three in WORK below, so the line stays checkable.
 */
export const HERO = {
  titleLines: ['We build products', 'and solve business', 'problems'],
  markWord: 'business',
  lede:
    'From field research and market strategy to working software, Arthakram takes a project from an unclear brief to an output someone can use.',
  claim:
    '15+ mandates delivered - healthcare skilling outreach, island market feasibility, biofuel supply chain.',
  // Co-brand line under the hero actions, mirroring the brochure cover which
  // sets the Arthakram lockup beside the Rishihood University mark. Neutral
  // wording: who delivers the work is stated plainly further down the page
  // rather than above the fold.
  affiliation: 'Based at',
}

/**
 * The pull-quote that runs directly beneath the hero. Taken verbatim from the
 * Vice Chancellor's endorsement on p7 and trimmed to its load-bearing sentence.
 * The full quote appears in the testimonials section.
 */
export const FEATURED_QUOTE = {
  text: 'Arthakram exemplifies what a future centric university club should aspire to be. It treats product thinking and consulting as applied disciplines.',
  name: 'Prof. Shobhit Mathur',
  role: 'Vice Chancellor, Rishihood University',
  photo: '/people/shobhit-mathur',
}

/**
 * Every figure here was restated by the club in August 2026 and supersedes the
 * count printed on p6 of the brochure. Five of the six moved up; "Products
 * shipped" moved down, from the brochure's 10+ to 5+, which is the club's own
 * correction and not a transcription slip - leave it at 5+ unless the club says
 * otherwise. "Competitions entered" is the one figure unchanged at 50+.
 *
 * The hero reads its three headline figures off this array by label, so a
 * number changed here changes both bands. Renaming a label breaks that link -
 * see HEADLINE_FIGURES in components/Hero.jsx.
 *
 * Ordered so the band leads with what was built and delivered. Competition
 * results are real and stay on the page, but they are the last two cells
 * rather than the headline.
 */
export const STATS = [
  { value: 5, suffix: '+', label: 'Products shipped' },
  { value: 15, suffix: '+', label: 'Client projects' },
  { value: 40, suffix: '+', label: 'Product breakdowns' },
  { value: 10, suffix: '+', label: 'Case studies' },
  { value: 50, suffix: '+', label: 'Competitions entered' },
  { value: 20, suffix: '+', label: 'Competitions won' },
]

// p3 - the "ideal learner" spread
export const POSITIONING = {
  eyebrow: 'Who this is for',
  title:
    "If building products and solving real business problems excites you, you're in the right place.",
  body: 'At Arthakram we study products, take them apart, and build the strategy back up from first principles. Then we ship: our own products, and the mandates clients bring us.',
  learnerTitle: 'The ideal learner',
  // Both supplied by the club - the first in August 2026, the second on 2 Aug
  // 2026. Each cropped to 4:5 with headroom above the head so the frame never
  // crops a face a second time. Two members rather than one, at the club's
  // request. Both captions were supplied by the club and name the campus that
  // member competed at, not necessarily where the frame itself was shot.
  learnerPhotos: [
    {
      src: '/work/ideal-learner',
      alt: 'Tanishkka, an Arthakram member, at IIT Roorkee, dressed for a competition round',
      caption: 'At IIT Roorkee',
      name: 'Tanishkka',
      href: 'https://www.linkedin.com/in/tanishkka/',
    },
    {
      src: '/work/ideal-learner-male',
      alt: 'Parth Sharma, an Arthakram member who competed at BITS Pilani, Pilani',
      caption: 'At BITS Pilani, Pilani',
      name: 'Parth Sharma',
      href: 'https://www.linkedin.com/in/parth-sharma-7a0a412b7/',
    },
  ],
  /**
   * The wants the brochure lists, broken into one line each and framed as a
   * condition the reader can answer yes or no to - the section is a self-test,
   * so each line asks rather than asserts. It ran as a single 60-word paragraph
   * before, which nobody reads standing up.
   *
   * The brochure's fourth line ("build a portfolio that makes you
   * unforgettable") is deliberately dropped: it is the only one of the four
   * that describes an outcome rather than something you would want to do.
   */
  learnerPoints: [
    {
      lead: 'If you like decoding',
      text: 'how Blinkit scaled overnight, how Notion became a cult product, how Meesho cracked tier-2 India',
    },
    {
      lead: 'If you want to compete',
      text: 'at IITs and top B-schools and actually win, not just attend',
    },
    {
      lead: 'If you want live consulting projects',
      text: 'with real companies, and mentors who came out of BCG and McKinsey',
    },
  ],
  kicker: 'If your instinct says "Let\'s figure out how this works," welcome to Arthakram.',
}

/**
 * p5 - "Consulting in action". Metrics quoted exactly as printed.
 *
 * `body` is an array of paragraphs, not one block. The brochure runs each
 * engagement as a single 55-70 word paragraph, which on the page read as a wall
 * nobody finishes: the mandate, the method and the finding all arrived in one
 * breath. Split so the first line is the mandate and the rest is what we did
 * about it, and `**marked**` on the problem and the figures so the load-bearing
 * half survives a reader who only scans. No fact was added in the compression -
 * every clause traces to the brochure's own sentence.
 */
export const WORK = [
  {
    id: 'apollo',
    slug: 'apollo-medskills-growth-and-outreach',
    discipline: 'Growth and outreach',
    sector: 'Healthcare',
    engagement: 'Growth',
    evidence: 'Verified metric',
    permission: 3,
    client: 'Apollo MedSkills Limited',
    logo: '/logos/apollo-medskills.png',
    type: 'Outreach & Digital Marketing',
    status: 'Delivered',
    note: "Arthakram's first commercial engagement",
    body: [
      "Our first commercial engagement, and the mandate was reach: **scale Apollo's healthcare skilling programmes across North India**.",
      'We ran it on two tracks at once. Online, **technical SEO, website audits and backlink development**. On the ground, **physical marketing campaigns and regional awareness programmes**.',
    ],
    metrics: [
      { value: '+7%', label: 'Organic traffic' },
      { value: '+13%', label: 'Conversion rate' },
    ],
    photo: '/work/apollo-outreach',
    photoAlt: 'Arthakram members running an on-ground Apollo MedSkills awareness campaign',
  },
  {
    id: 'lakshadweep',
    slug: 'lakshadweep-market-feasibility',
    discipline: 'Market research',
    sector: 'Public sector',
    engagement: 'Field study',
    evidence: 'Deliverable',
    permission: 3,
    client: 'Lakshadweep Government',
    logo: '/logos/lakshadweep-tourism.png',
    type: 'Market Analysis & Strategy',
    status: 'Delivered',
    note: 'With the Deputy Collector cum CEO (DANICS)',
    body: [
      'A **3-week on-site feasibility study across Agatti and Amini Islands**, run with the Deputy Collector cum CEO (DANICS).',
      '**Tourism was shifting after private acquisitions**, so we looked for the opening elsewhere and found it in coir: **a B2B supply chain modelled at an 18% expected margin**.',
      'A second proposal came out of the same trip - **gamified, local-language education platforms**, to get past the language barrier rather than around it.',
    ],
    metrics: [
      { value: '3 wks', label: 'On-site study' },
      { value: '18%', label: 'Expected margin' },
    ],
    photo: '/work/lakshadweep-field',
    photoAlt: 'Arthakram team on site in Lakshadweep with local coir producers',
  },
  {
    id: 'renewlium',
    slug: 'renewlium-e20-supply-chain',
    discipline: 'Operations and supply chain',
    sector: 'Energy',
    engagement: 'Advisory',
    evidence: 'Deliverable',
    permission: 2,
    // Logo artwork reads RENEWLIUM; the brochure body text spells it
    // "Renewelium". The company's own mark is used here.
    client: 'Renewlium',
    logo: '/logos/renewlium.png',
    type: 'Supply Chain Strategy',
    status: 'In progress',
    note: 'Nationwide E20 fuel transition',
    body: [
      'Advising Renewlium on the **nationwide transition to E20 fuel production**.',
      'End-to-end supply chain analysis for **used cooking oil procurement** and its transesterification into high-grade biofuel, plus **the feasibility of modular plants across North-Eastern India**.',
      'What we hand over is a **cost-optimisation model and strategic roadmap** for supply to Oil Marketing Companies and private stakeholders.',
    ],
    metrics: [
      { value: 'E20', label: 'Fuel mandate' },
      { value: 'NE India', label: 'Plant feasibility' },
    ],
    photo: '/work/renewlium-supply',
    photoAlt: 'Cargo shipping in the Renewlium used-cooking-oil supply chain analysis',
  },
]

/**
 * Mandates that are running right now, supplied directly by the club president
 * in August 2026. These have no photography yet, so they render as compact
 * cards beside the three case studies rather than as full case studies.
 *
 * Deliberately absent, and not to be added without a second confirmation:
 *   - the contract value of each mandate (client commercials, not ours to print)
 *   - mandates still in discussion, and the names of the executives they are
 *     being discussed with
 *   - one collaboration the club asked to be kept confidential until it is
 *     formalised
 */
export const WORK_ACTIVE = [
  {
    id: 'fresheria',
    slug: 'fresheria-product-and-strategy',
    discipline: 'Product development',
    sector: 'Food and beverage',
    engagement: 'Build',
    evidence: 'Live product',
    permission: 2,
    client: 'Fresheria',
    logo: '/logos/client-fresheria.png',
    type: 'Product Development & Business Strategy',
    status: 'Active',
    body:
      'Arthakram is building out Fresheria’s product and the business strategy around it, end to end.',
    site: 'https://fresheria.in',
    siteLabel: 'fresheria.in',
  },
  {
    id: 'seetemples',
    slug: 'temple-services-app',
    discipline: 'Product development',
    sector: 'Consumer services',
    engagement: 'Build',
    evidence: 'Live product',
    permission: 1,
    client: 'SeeTemples',
    logo: null,
    type: 'Service App Development',
    status: 'In progress',
    body:
      'A service-based application integrating temples across India, in build now.',
    site: 'https://work-pi-khaki.vercel.app/',
    siteLabel: 'Progress build',
  },
]

/**
 * Organisations Arthakram members have worked with, supplied by the club
 * president. This is a credibility strip inside the client-work section, not a
 * claim that every one of these is a club-level mandate - the caption on the
 * page says exactly that.
 *
 * `logo` is only set where a real mark was obtained from that organisation's
 * own domain. Where no licensed file exists yet the name is set in our own
 * typeface instead, because an invented mark is worse than a wordmark.
 */
export const CLIENTS = [
  // Ordered at the club's request: government and public-sector bodies lead the
  // wall, then education, then the rest. Within each block the order is the
  // engagement's own weight, not alphabetical.
  //
  // `square` marks a mark that is roughly square rather than a wide wordmark,
  // so it can be set taller and still read at the same optical weight.
  // `status` is only set where the relationship is not yet a delivered or
  // running engagement - the tile then says so on its face.

  // --- government and public sector ---
  // Included at the club's instruction, unlabelled at the club's instruction.
  // For the record: the club's own August 2026 update describes this as an
  // exploratory visit to the ISRO incubation office rather than a signed
  // engagement. The club owns that call; this comment exists so nobody later
  // mistakes the tile for evidence of a delivered mandate.
  { name: 'ISRO', logo: '/logos/client-isro.png', square: true },
  { name: 'Government of Punjab', logo: '/logos/client-punjab.png', square: true },

  // --- companies the club asked to lead the non-government half ---
  // These three replaced the Lakshadweep Tourism mark and the Apollo MedSkills
  // mark on the wall, at the club's instruction in August 2026. Both
  // engagements keep their full case studies above - only the wall changed.
  // A fourth replacement, Experiment Labs, was named and then explicitly
  // deferred; its mark is deliberately not here yet.
  { name: 'Scale AI', logo: '/logos/client-scale.png', square: true },
  // The lime field is the mark, not a background we added, so this one is not
  // trimmed to its glyph the way the others are.
  // Wide wordmark (roughly 5:1), so it takes the default tile rather than the
  // square/fill treatment reserved for compact marks.
  { name: 'Handshake AI', logo: '/logos/client-handshake.png' },
  { name: 'ETV', logo: '/logos/client-etv.png', square: true },

  // --- education ---
  { name: 'Arizona State University', logo: '/logos/client-asu.png' },
  // Cintana Education was removed from the wall in August 2026 at the club's
  // instruction: the only mark obtainable was the bare arrow device with no
  // wordmark, which read as a clipped graphic rather than an organisation.
  { name: 'Scaler', logo: '/logos/client-scaler.png' },
  // Replaced Newton School on the wall at the club's instruction, August 2026.
  { name: 'Almabase', logo: '/logos/client-almabase.png' },
  // allendigital.in no longer resolves; mark taken from ALLEN Digital's own
  // company profile on theorg.com, supplied by the club.
  { name: 'Allen Digital', logo: '/logos/client-allen.png', square: true },

  // --- companies ---
  { name: 'Wiom', logo: '/logos/client-wiom.png' },
  { name: 'Fresheria', logo: '/logos/client-fresheria.png', square: true },
  // Velectron Labs has no site of its own; mark taken from the Telangana
  // government's RICH programme page, which lists it as a portfolio company.
  { name: 'Velectron Labs', logo: '/logos/client-velectron.png' },
]

// p6 - products the club has broken down. Order and identity taken from the
// brochure's own 5×5 grid read left to right, so every label matches its mark.
export const BREAKDOWNS = [
  { name: 'ABHA', file: 'abha' },
  { name: null, file: '_unidentified' }, // mark present in the brochure; brand not identified
  { name: 'Blinkit', file: 'blinkit' },
  { name: 'Flyo', file: 'flyo' },
  { name: 'Swiggy', file: 'swiggy' },
  { name: '7-Eleven', file: '7-eleven' },
  { name: 'Notion', file: 'notion' },
  { name: 'LinkedIn', file: 'linkedin' },
  { name: 'Meesho', file: 'meesho' },
  { name: 'Kuku FM', file: 'kuku-fm' },
  { name: 'Duolingo', file: 'duolingo' },
  { name: 'Ather', file: 'ather' },
  { name: 'PhysicsWallah', file: 'physicswallah' },
  { name: 'Groww', file: 'groww' },
  { name: 'WhatsApp', file: 'whatsapp' },
  { name: 'boAt', file: 'boat' },
  { name: 'Urban Company', file: 'urban-company' },
  { name: 'Wakefit', file: 'wakefit' },
  { name: 'Pine Labs', file: 'pine-labs' },
  { name: 'Snapdeal', file: 'snapdeal' },
  { name: 'Amazon', file: 'amazon' },
  { name: 'LG', file: 'lg' },
  { name: 'Walmart', file: 'walmart' },
  { name: 'Tata Motors', file: 'tata-motors' },
  { name: 'Maggi', file: 'maggi' },
]

// pp8-9 - competition and event photography. Captions come from the brochure's
// own pill badges, or from signage legible inside the photograph itself.
export const GALLERY = [
  { file: 'team-trophy', badge: 'Core team', caption: 'The 2026 core team', size: 'wide' },
  { file: 'sih-25-judging', badge: "SIH'25", caption: 'Smart India Hackathon, judging round', size: 'wide' },
  { file: 'bitsom-25-campus', badge: "BITSOM'25", caption: 'BITS Pilani campus round' },
  { file: 'product-stage-win', badge: 'Prize', caption: 'Product competition, winning cheque' },
  { file: 'iit-roorkee-2026', badge: "IIT Roorkee '26", caption: 'Mind the Product, E-Summit', size: 'wide' },
  { file: 'masters-union', badge: 'Masters’ Union', caption: 'Masters’ Union × SuperYou' },
  { file: 'venture-varsity', badge: 'Venture Varsity', caption: 'Venture Varsity finals' },
  { file: 'achievements-celebration', badge: 'Awards', caption: 'Achievements celebration' },
  { file: 'faculty-cohort', badge: 'Cohort', caption: 'Cohort with visiting faculty', size: 'wide' },
  { file: 'pitch-room', badge: 'Pitch', caption: 'Internal pitch review' },
  { file: 'apollo-uzbekistan', badge: 'Apollo', caption: 'Apollo MedSkills field material' },
  { file: 'iit-roorkee-campus', badge: 'IIT Roorkee', caption: 'On campus at IIT Roorkee' },
  { file: 'team-offsite', badge: 'Offsite', caption: 'Team offsite' },
]

/**
 * Products the club has built and shipped.
 * Every description, language and link below is read from the repository's own
 * GitHub metadata and README - none of it is written from scratch.
 * `mark` is only set where the project ships a real logo of its own.
 *
 * `build` is the build note for each product: the stack, the internal shape,
 * the decisions taken and what is still open. Every line is read off that
 * repository's own README, architecture block or CI configuration. Nothing in a
 * build note is inferred - where the README does not say, the line is absent.
 */
export const PRODUCTS = [
  {
    id: 'lxos',
    slug: 'lxos',
    state: 'shipped',
    name: 'LXOS',
    tag: 'Learner Experience OS',
    mark: null,
    lang: 'Next.js · MongoDB',
    status: 'Rolling out campus-wide',
    featured: true,
    // Category and tags describe what the product is and what it is made of.
    // Both are read off the repository, not chosen for effect.
    category: 'Campus operations',
    tags: ['Web app', 'Next.js', 'MongoDB', 'Role-based access', 'Budgets', 'Scheduling'],
    body:
      'A learner-management platform for running clubs, clans and extracurricular activities - events and calendars, room bookings, club and clan budgets with health indicators, a clan leaderboard, and role-based access for admins, the LX team, club heads and finance.',
    // Supplied by the club: campus-wide rollout across Rishihood, endorsed by
    // the COO. Rishihood runs six schools on a 25-acre Sonipat campus.
    note: 'Being implemented campus-wide across Rishihood University. Endorsed by Sandeep sir and Soumya Aggarwal.',
    // `href` is a LinkedIn profile in both cases, which is why each chip carries
    // the LinkedIn mark rather than a bare underline.
    endorsements: [
      {
        name: 'Sandeep Sarmah',
        photo: '/people/sandeep-endorsement.jpg',
        href: 'https://in.linkedin.com/in/sandeepsarmah',
      },
      {
        name: 'Soumya Aggarwal',
        photo: '/people/soumya-endorsement.png',
        href: 'https://in.linkedin.com/in/soumyaaggarwalrishihooduniversity',
      },
    ],
    repo: 'https://github.com/karn-cyber/LXOS',
    site: 'https://learnerexperienceos.vercel.app/',
    // Screenshots are the project's own, from its `screenshots/` directory.
    shot: '/products/lxos-dashboard',
    shotAlt: 'The LXOS dashboard, showing upcoming events and pending approvals',
    gallery: [
      { src: '/products/lxos-calendar', alt: 'LXOS calendar with colour-coded club, clan and LX events' },
      { src: '/products/lxos-clans', alt: 'LXOS clan leaderboard with points and budgets' },
      { src: '/products/lxos-analytics', alt: 'LXOS analytics view' },
    ],
    // Repository owner, so the credit is a matter of record. `href` is a
    // LinkedIn profile, which is why the credit carries the LinkedIn mark.
    builder: {
      name: 'Neelanshu Karn',
      role: 'Built LXOS',
      photo: '/people/neelanshu-karn',
      href: 'https://www.linkedin.com/in/neelanshu-karn',
    },
    // The nine modules listed as implemented in the repository's README.
    modules: [
      { name: 'Calendar', text: 'Day, week and month views with club, clan and LX events colour-coded apart.' },
      { name: 'Events', text: 'Requests, approval workflow, status and a budget tracked per event.' },
      { name: 'Clubs', text: 'Budget progress bars with green, amber and red health indicators.' },
      { name: 'Clans', text: 'Leaderboard sorted on points, each clan with its own colour and budget.' },
      { name: 'Rooms', text: 'Room booking with conflict detection before a slot is confirmed.' },
      { name: 'Finance', text: 'Expense verification against uploaded bills, and budget-usage approval.' },
      { name: 'Achievements', text: 'A repository of achievements that feeds clan points directly.' },
      { name: 'Files', text: 'Tagged file repository with search, so a document survives the term.' },
      { name: 'Analytics', text: 'Dashboard counts and Recharts views over events, clubs and spend.' },
    ],
    // The four-role permission matrix, quoted from the README's own breakdown.
    roles: [
      { name: 'Admin', text: 'Full access. Creates and deletes events, clubs and rooms, approves bookings and budgets, manages users and clans.' },
      { name: 'LX team', text: 'Creates LX events, manages budgets, uploads bills, reads analytics.' },
      { name: 'Club head', text: 'Requests events and rooms, adds requirements, sees its own club budget.' },
      { name: 'Finance', text: 'Verifies expenses, views bills, approves budget usage, reads analytics.' },
    ],
    build: {
      stack: 'Next.js 14 App Router · Tailwind + shadcn/ui · MongoDB with Mongoose · NextAuth v5 · FullCalendar · Recharts',
      notes: [
        {
          label: 'Shape',
          text: 'Nine Mongoose models - user, club, clan, room, event, booking, expense, achievement, file. The permission matrix lives in one module and route protection is middleware, so a role is defined in a single place rather than checked per page. Sessions are JWT.',
        },
        {
          label: 'Calls we made',
          text: 'No gradients, one radius and outline icons only, so an operations tool reads calm rather than consumer. The database ships with a seed script - four clans, ten clubs, six rooms, four demo users - so any reviewer sees the same state we do. Uploads are stored locally while the pilot is on one campus.',
        },
        {
          label: 'Still open',
          text: 'Real-time calendar updates and filters, bill-image storage, room-utilisation charts, a unified approval dashboard, email notifications and audit logs.',
        },
      ],
    },
  },
  {
    id: 'arth',
    slug: 'arth',
    state: 'beta',
    name: 'ARTH',
    tag: 'Tax gap intelligence',
    mark: '/products/arth.svg',
    lang: 'Dart · Android',
    status: 'Controlled beta',
    category: 'Personal finance',
    tags: ['Android', 'Flutter', 'On-device SMS', 'OCR', 'Tax engine', 'Privacy-first'],
    body:
      'An Android money workspace for early-career salaried Indians. It starts at the offer letter and payslip rather than a generic budget: check that pay matches what was promised, keep reimbursement evidence ready, surface repeat work costs, and test a major life decision before committing to it.',
    tagline: 'Not a rupee less. Not a rupee more.',
    repo: 'https://github.com/rish106-hub/ARTH',
    site: 'https://arth-website.vercel.app',
    shot: '/products/arth-shot',
    shotAlt: 'The ARTH tax journey screen',
    // Repository owner, so the credit is a matter of record. Photograph
    // supplied by him on 23 June 2026, cropped square for the avatar.
    builder: {
      name: 'Rishav Dewan',
      role: 'Built ARTH',
      photo: '/people/rishav-dewan-portrait',
      href: 'https://www.linkedin.com/in/rishav-dewan',
    },
    build: {
      stack: 'Flutter · Riverpod · GoRouter · Fastify on Node and TypeScript · PostgreSQL-compatible CockroachDB · FCM',
      notes: [
        {
          label: 'Shape',
          text: 'Payroll, spending, recovery and tax each run as a deterministic engine inside the app. SMS extraction happens on the device; documents go through capture, OCR, review, confirmation and encrypted storage before any value is used.',
        },
        {
          label: 'Calls we made',
          text: 'A model never calculates tax or picks a regime - a versioned rule engine does that for FY 2025-26. Categorisation is rules-first, and only unresolved transactions reach a minimised, redacted classification pass. A parsed document is not a verified fact until the user confirms it, and figures are labelled tracked rather than presented as a bank balance.',
        },
        {
          label: 'Delivery',
          text: 'Shipped as a signed APK through GitHub Releases with a checksum and update manifest. CI gates on dart format, flutter analyze and flutter test for the app, and npm check, test and build for the backend.',
        },
      ],
    },
  },
  /**
   * CompeteIQ. Unlike the other two this one has no public repository, so every
   * line below is read off the live product at competeiq-xpzw.vercel.app -
   * headline copy, the three things it produces, and the three-step setup, all
   * quoted or tightened from the page's own words. The framework is read from
   * the response headers the deployment sends (`server: Vercel`,
   * `x-nextjs-prerender`), not assumed. Where the product does not say, this
   * entry does not either: there is no test or delivery note, because there is
   * nothing published to read one off.
   */
  {
    id: 'competeiq',
    slug: 'competeiq',
    state: 'shipped',
    name: 'CompeteIQ',
    tag: 'Competition prep intelligence',
    mark: null,
    lang: 'Next.js',
    status: 'Live, free to start',
    category: 'Competition intelligence',
    tags: ['Web app', 'Next.js', 'Brief analysis', 'Mock judging', 'Prep planning'],
    body:
      'Reads a competition’s brief and turns it into a day-by-day plan sized to your team and deadline, drills you with mock-judge questions while there is still time to fix the answer, and tracks what is still missing before the clock decides for you - on any competition, listed or not.',
    tagline: 'Know how you’ll be judged.',
    site: 'https://competeiq-xpzw.vercel.app/',
    shot: '/products/competeiq-shot',
    shotAlt: 'The CompeteIQ landing page - “Know how you’ll be judged”',
    // Built by Puneet Kathuria. No photo file supplied yet - add one to
    // public/people/ (matching the other builder entries) once available.
    builder: {
      name: 'Puneet Kathuria',
      role: 'Built CompeteIQ',
      photo: '/people/puneet-kathuria',
      href: 'https://www.linkedin.com/in/puneet-kathuria-33a296220/',
    },
    build: {
      stack: 'Next.js, prerendered and served on Vercel · Google sign-in',
      notes: [
        {
          label: 'Shape',
          text: 'A competition link goes in, or the brief itself where the page needs a login. The app shows you what it read before anything is built on top of it. Plan, role assignments and mock judging then sit in one workspace that remembers where you stopped.',
        },
        {
          label: 'Calls we made',
          text: 'Listings go stale, so the deadline, prize and team size stay editable - the entrant gets the last word over whatever was scraped. Every task in a plan has to trace back to something the brief actually rewards, rather than being general advice that would fit any competition.',
        },
      ],
    },
  },
]

/**
 * Blogs. The Medium pieces are the club's long-form product breakdowns; the
 * titles, dates and URLs are read from the author's Medium profile. The
 * LinkedIn items are shorter analysis posts read from the Arthakram company
 * page - LinkedIn does not expose stable per-post URLs to us, so they link to
 * the company feed. Every item opens on the platform it was published on.
 *
 * `category` is the sector the piece is about; `tags` are the themes it argues
 * about. Both are read off the piece itself. `card: true` marks the six that
 * get the card layout - the rest render as the vertical list underneath.
 */
export const BLOGS = [
  {
    card: true,
    kind: 'Breakdown',
    category: 'Quick commerce',
    tags: ['Retail', 'Consumer behaviour', 'Unit economics'],
    title: 'Beyond the 10-minute delivery: 5 counter-intuitive truths reshaping Indian retail',
    blurb:
      'The daily question for the modern Indian consumer has moved from where to shop to how much a saved ten minutes is actually worth.',
    date: '29 Jan 2026',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/beyond-the-10-minute-dash-5-counter-intuitive-truths-reshaping-indian-retail-a3837f8e54b6',
  },
  {
    card: true,
    kind: 'Breakdown',
    category: 'Edtech',
    tags: ['Bharat', 'Unit economics', 'Distribution'],
    title: 'Breaking down PW: building a billion-dollar edtech empire in Bharat',
    blurb:
      'How PhysicsWallah turned a YouTube channel into national edtech infrastructure, and what the unit economics actually look like.',
    date: '25 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/breaking-down-pw-building-a-billion-dollar-edtech-empire-in-bharat-3db11f8f1fde',
  },
  {
    card: true,
    kind: 'Breakdown',
    category: 'Media & OTT',
    tags: ['Hyperlocal', 'Content strategy', 'Distribution'],
    title: 'Breaking down Stage OTT: India’s hyperlocal OTT market',
    blurb:
      'The shifting epicentre of Indian digital entertainment, and why dialect-first content is a distribution strategy rather than a genre.',
    date: '20 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/breaking-down-stage-ott-indias-hyperlocal-ott-market-2433adb8e59b',
  },
  {
    card: true,
    kind: 'Breakdown',
    category: 'Audio',
    tags: ['Vernacular', 'Subscriptions', 'Product-market fit'],
    title: 'How Kuku FM unlocked India’s vernacular audio market',
    blurb:
      'The sound of a new India: what Kuku FM understood about paid audio that the incumbents did not.',
    date: '9 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/how-kuku-fm-unlocked-indias-vernacular-audio-market-2e34f6e0f56b',
  },
  {
    card: true,
    kind: 'Breakdown',
    category: 'E-commerce',
    tags: ['Bharat', 'Supply side', 'Cost structure'],
    title: 'Decoding Meesho’s ultra-efficient, merchant-first strategy',
    blurb:
      'When the conversation turns to building for Bharat it usually turns to Meesho. This is the merchant side of that machine.',
    date: '4 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/decoding-meeshos-ultra-efficient-merchant-first-strategy-c9ecbb640816',
  },
  {
    card: true,
    kind: 'Field note',
    category: 'Enterprise AI',
    tags: ['Adoption', 'Workflow design'],
    title: 'The AI adoption gap',
    blurb:
      '57% of enterprises have AI somewhere in a core process; roughly 11% report hitting the goal they bought it for. The gap is workflow redesign, not tool selection.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
  {
    kind: 'Field note',
    category: 'FMCG',
    tags: ['Moats', 'Logistics'],
    title: 'How Asian Paints built its moat',
    blurb:
      'Market expansion and predictive logistics, rather than an aggressive fight for share - a moat built out of distribution discipline.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
  {
    kind: 'Field note',
    category: 'Quick commerce',
    tags: ['Data', 'Demand discovery'],
    title: 'Zepto and the second act of quick commerce',
    blurb:
      'From delivery logistics to behavioural data and demand discovery. The delivery promise was the acquisition channel, not the product.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
  {
    kind: 'Field note',
    category: 'Product craft',
    tags: ['Stakeholders', 'Research'],
    title: 'When the user and the payer are different people',
    blurb:
      'Stakeholder feedback gets complicated the moment the person using the product is not the person buying it. Children’s products make the problem obvious.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
]

// p4 - "Guest lectures from industry leaders", plus the club's standing mentors.
// The three added entries were supplied by the club; LinkedIn blocks automated
// fetching (HTTP 999), so their roles are recorded as supplied or as confirmed
// by public reporting, and none of them has a photograph on the site.
export const MENTORS = [
  {
    name: 'Dr. Srinivasa Rao Pulijla',
    role: 'CEO, Apollo MedSkills',
    kind: 'Guest lecture',
    topic: 'Healthcare skilling at scale',
    photo: '/people/srinivasa-rao-pulijla',
    company: { name: 'Apollo MedSkills', logo: '/logos/mentor-apollo.webp' },
    body:
      'Dr. Pulijala provided an in-depth immersion into the Indian healthcare sector. He mentored the team on the nuances of skill development programs and the strategic requirements for upscaling healthcare initiatives. His insights into industry dynamics were instrumental in helping us understand how to solve large-scale, real-world problems.',
  },
  {
    name: 'Anuj Guruwara',
    role: 'Orator & Communication Coach',
    kind: 'Guest lecture',
    topic: 'Pitch & narrative',
    photo: '/people/anuj-guruwara',
    company: { name: 'Sherwood Public School', logo: '/logos/mentor-sherwood.png' },
    body:
      'Effective consulting is as much about communication as it is about data. Anuj Guruwara trained our team in the art of the pitch, teaching us how to transform complex ideas into appealing, persuasive narratives. His sessions focused on how to impress stakeholders and deliver presentations that are both easy to digest and impossible to ignore.',
  },
  {
    // Heading spelling from p4; the body text of the same page also renders it
    // "Arakesh" / "Aarakesh". The heading is used.
    name: 'Aaraksh Venkataraman',
    role: 'Former Consultant, BCG',
    kind: 'Guest lecture',
    topic: 'Consulting frameworks',
    photo: '/people/aaraksh-venkataraman',
    company: { name: 'BCG', logo: '/logos/mentor-bcg.png' },
    body:
      'Drawing from his experience at Boston Consulting Group, Aaraksh taught us the core principles and frameworks that define global consulting. From choosing the right framework for a specific industry to understanding the fundamental purpose of a consultant, he equipped the team with a systematic, professional approach to problem solving.',
  },
  {
    name: 'Ankit Goswami',
    kind: 'Mentor',
    topic: 'Product management',
    // Title as captioned on the club's own interview graphic. Public sources
    // render it as "Senior Global Product Manager"; the club's caption is used.
    role: 'Product Leader, Expedia Group',
    photo: '/people/ankit-goswami',
    fit: 'photo',
    company: { name: 'Expedia Group', logo: '/logos/mentor-expedia.png' },
    href: 'https://www.linkedin.com/in/ankit-goswami/',
    body:
      'Over a decade in product across adtech, fintech, traveltech, e-commerce and telecom, including a spell at Amazon, and now building e-commerce products at Expedia Group. He also teaches on Airtribe’s product management course, and brings our members the part of the craft that only shows up once a product has real users.',
  },
  {
    name: 'V. V. Lakshminarayana',
    kind: 'Mentor',
    topic: 'Forensic diligence',
    // Public reporting: 1990-batch IPS officer, former Joint Director of the
    // CBI, led the Satyam investigation as a DIG-rank officer.
    role: 'Former Joint Director, CBI',
    photo: '/people/vv-lakshminarayana',
    fit: 'photo',
    // Round seal, not a wordmark - `crest: true` gives it the square plate so
    // it isn't pillarboxed down small inside the wide wordmark-shaped default.
    company: { name: 'Central Bureau of Investigation', logo: '/logos/mentor-cbi.png', crest: true },
    href: 'https://en.wikipedia.org/wiki/V._V._Lakshminarayana',
    body:
      'The officer who investigated the Satyam scandal, India’s largest corporate accounting fraud, and went on to serve as Joint Director of the CBI. He works with our members on the unglamorous half of diligence: how financial statements are made to lie, and what an investigator actually looks for before accusing anyone of anything.',
  },
  {
    name: 'Sahil Agarwal',
    kind: 'Mentor',
    topic: 'Applied AI',
    // Role as supplied by the club; LinkedIn could not be fetched to verify.
    // Not to be confused with Sahil Aggarwal, CEO of Rishihood University,
    // who appears in the testimonials section - different person.
    role: 'AI Architect',
    photo: '/people/sahil-agarwal',
    // Square headshot rather than a background-removed cutout, so it is framed
    // as a photograph instead of being bottom-anchored on the gradient.
    fit: 'photo',
    // No organisation mark. The file previously shipped here was the IIT Indore
    // emblem sitting under the label "AI Architect" - an institution's crest
    // standing in for a job title, which is not a company mark and reads as a
    // claim nobody made. Removed with the file. Send the real employer and we
    // will set it; until then the role line carries the role alone.
    company: null,
    href: 'https://in.linkedin.com/in/sahil-agarwalaiarchitect',
    body:
      'Works with the team on where machine learning genuinely belongs in a product and where it is an expensive way to avoid a decision - architecture, evaluation, and the difference between a demo that impresses a room and a system that survives production.',
  },
]

// p7 - "Endorsements from visionaries"
export const ENDORSEMENTS = [
  {
    name: 'Prof. Shobhit Mathur',
    role: 'Vice Chancellor, Rishihood University',
    photo: '/people/shobhit-mathur',
    quote:
      "Arthakram's focus on first-principles thinking, structured problem-solving, and outcome orientation. The consistent use of strategic frameworks, exposure to high-stakes projects, and strong performance across national competitions - Arthakram exemplifies what a future centric university club should aspire to be. It treats product thinking and consulting as applied disciplines.",
  },
  {
    name: 'Sahil Aggarwal',
    role: 'CEO, Rishihood University',
    photo: '/people/sahil-aggarwal',
    quote:
      'I firmly believe that the best learning happens when peers lead each other toward real-world problem-solving. The Arthakram Consulting Club at Rishihood University is doing exactly that - providing our learners with invaluable, hands-on exposure to consulting and collaboration. I wholeheartedly wish them continued success as they empower learners to grow and excel.',
  },
  {
    name: 'Soumya Aggarwal',
    role: 'COO, Rishihood University',
    photo: '/people/soumya-aggarwal',
    quote:
      'Arthakram stands as a powerful example of what student-led initiatives can achieve when guided by purpose. It has not only created a platform for learners to engage with real-world consulting challenges but has also nurtured critical thinking and professional discipline among students. I deeply appreciate the team’s commitment to excellence and their drive to create impact both within and beyond the university.',
  },
]

// p10 - "Heart of Arthakram". Every photograph-to-name mapping was verified
// against the printed label beneath that person's card in the brochure.
// LinkedIn URLs are only the three the club supplied; the rest are left absent
// rather than guessed.
export const TEAM = [
  {
    // Brochure prints "Rishav Diwan". The club's own email address and LinkedIn
    // handle both read "Dewan", so that spelling is used.
    name: 'Rishav Dewan',
    role: 'President',
    role2: 'Product Vertical Head',
    photo: '/team/rishav-dewan',
    linkedin: 'https://www.linkedin.com/in/rishav-dewan',
  },
  {
    name: 'Pihu Soni',
    role: 'Founder',
    photo: '/team/pihu-soni',
    linkedin: 'https://in.linkedin.com/in/pihu-soni-18422922b',
  },
  {
    name: 'Aryu Rao',
    role: 'Vice President',
    role2: 'Consulting Vertical Head',
    photo: '/team/aryu-rao',
    linkedin: 'https://www.linkedin.com/in/aryu-rao',
  },
  { name: 'Tanish Garg', role: 'Product Pods Head', photo: '/team/tanish-garg' },
  { name: 'Ashna Jain', role: 'Head of Operations', photo: '/team/ashna-jain' },
  { name: 'Aradhya Tiwari', role: 'Product Competitions Head', photo: '/team/aradhya-tiwari' },
  { name: 'Dev Jindal', role: 'Research and Analysis Head', photo: '/team/dev-jindal' },
  { name: 'Aaloke Eppalapalli', role: 'Creative Head', photo: '/team/aaloke-eppalapalli' },
  { name: 'Vaidehi Sahu', role: 'Social Media Head', photo: '/team/vaidehi-sahu' },
  { name: 'Hemanth Tenneti', role: 'Product Analysis Head', photo: '/team/hemanth-tenneti' },
]

// p11 - the two ways in
/**
 * The two ways in, and they are no longer presented side by side: an
 * organisation weighing a mandate does not need to read a recruitment pitch,
 * and a prospective member does not need the commercial terms. PARTNER runs in
 * the client path; MEMBERSHIP runs in the join band near the foot of the page.
 *
 * The old partner copy ("professional bandwidth", "precision and fresh
 * perspectives") described an ambition rather than a service. What replaces it
 * states what arrives, when, and who owns it.
 */
export const PARTNER = {
  id: 'partner',
  eyebrow: 'For organisations',
  title: 'Bring us a problem',
  // Short on purpose. The steps underneath already say how it runs; a paragraph
  // that repeats them makes the card look like terms and conditions.
  body:
    'Research, strategy, operations and product builds - the kind of brief that is still a question. Scoped in writing, run by named owners.',
  stepsTitle: 'What happens after you write',
  steps: [
    {
      label: 'First conversation',
      text: 'A short call on the decision you need made. No brief required in advance.',
    },
    {
      label: 'Scope note',
      text: 'The question as we understand it, the evidence we would gather, the timeline. You approve it before anyone starts.',
    },
    {
      label: 'Delivery and debrief',
      text: 'Deliverables, the assumptions behind them, and a debrief you control the publication of.',
    },
  ],
  cta: {
    label: 'Discuss a project',
    href: 'mailto:arthakram@rishihood.edu.in?subject=Project%20enquiry',
  },
}

export const MEMBERSHIP = {
  id: 'join',
  // Not "For Rishihood students": the referral route is open to anyone who wants
  // in, and gating the eyebrow turned away readers before they read a word.
  eyebrow: 'For anyone who wants in',
  title: 'Join Arthakram',
  body:
    'Membership is by referral, and interest counts for more than a year of study. We look for people who want live mandates and the accountability that comes with them, not a line on a resume.',
  stepsTitle: 'The membership process',
  steps: [
    {
      label: 'Direct engagement',
      text: 'Reach out to any current member to discuss your interests and why you want to contribute to the community.',
    },
    {
      label: 'Referral & review',
      text: 'If your passion aligns with our goals, you will be referred for a meeting with our core team. We look for candidates who demonstrate the potential to add value to our high-stakes consulting projects.',
    },
  ],
  cta: {
    label: 'Apply to join',
    href: 'mailto:arthakram@rishihood.edu.in?subject=Membership%20enquiry',
  },
}

/**
 * What we are hired for, named after the mandates in WORK rather than as
 * capability marketing - "Operational Excellence" describes an aspiration,
 * "Operations and supply chain" describes the Renewlium engagement.
 */
export const CAPABILITIES = [
  'Product strategy',
  'Market research',
  'Growth and outreach',
  'Operations and supply chain',
  'Product development',
]

/**
 * The delivery model. This replaces capability marketing: an organisation
 * deciding whether to hand over a problem wants to know what the five weeks
 * look like, what we will ask them for, and what lands at the end.
 *
 * Every step below is drawn from an engagement already on this page - the
 * three-week Agatti and Amini field study, Apollo's two-track outreach build,
 * the Renewlium supply-chain model - so none of it is a process invented for
 * the website.
 */
export const HOW_WE_WORK = {
  eyebrow: 'How we work',
  title: 'Five steps from an unclear brief to a decision you can act on.',
  body:
    'Most briefs arrive as a symptom rather than a question. The first week is spent turning it into one, because everything after that depends on getting it right.',
  steps: [
    {
      name: 'Frame the decision',
      text: 'We restate the brief as the decision you actually have to make, and agree what evidence would settle it.',
    },
    {
      name: 'Gather evidence',
      text: 'Desk research, field interviews, site visits and product data. Where the answer is on the ground, we go there.',
    },
    {
      name: 'Build the recommendation',
      text: 'A model, a strategy or working software, depending on what the decision needs. Assumptions stated separately from findings.',
    },
    {
      name: 'Test it',
      text: 'Pressure-tested with the operators, users or stakeholders who would have to live with it before it reaches you.',
    },
    {
      name: 'Hand over and debrief',
      text: 'Deliverables, the reasoning behind them, and what we would do differently. Published only with your approval.',
    },
  ],
  needsTitle: 'What we need from you',
  needs: [
    {
      name: 'One decision owner',
      text: 'A single person who can answer questions and sign off. Committees stall three-week studies.',
    },
    {
      name: 'Access',
      text: 'Whatever the question needs: data, the site, your operators, or an hour with your customers.',
    },
    {
      name: 'A publication call',
      text: 'Say up front what can be public. Client name, logo, figures and screenshots are each a separate yes or no.',
    },
  ],
  note:
    'Scope, duration and commercial terms are agreed per mandate before work starts. Every engagement on this page was scoped that way.',
}

// Club accounts, supplied by the club. `brand` is the platform's own hex, used
// only on hover so the row reads as Ink until you reach for it.
export const SOCIALS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '/company/arthakram',
    href: 'https://in.linkedin.com/company/arthakram',
    brand: '#0A66C2',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@arthakram',
    href: 'https://www.instagram.com/arthakram',
    brand: '#E1306C',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '/Arthakram',
    href: 'https://github.com/Arthakram',
    brand: '#181717',
  },
]

/* ==========================================================================
   The student side (/join)
   --------------------------------------------------------------------------
   A different reader entirely. The client arrives knowing what consulting is
   and asking whether we are safe to hire; a prospective member often arrives
   knowing neither, so this content answers questions in the order a newcomer
   asks them rather than the order we find flattering.

   Anything the leads have to confirm is marked `pending: true` and renders as a
   visible "to be confirmed" line. It is deliberately not filled with a
   plausible guess: a newcomer who joins on an invented number leaves in three
   weeks and tells everyone why.
   ========================================================================== */

export const JOIN_HERO = {
  titleLines: ['Learn to build', 'products and solve', 'business problems'],
  markWord: 'products',
  lede:
    'We take real business problems and real products apart, then build the answers. You learn by doing the work, on live mandates, with someone senior accountable alongside you.',
  claim: 'No experience required. Curiosity is the entry requirement.',
}

/** What we do, in three sentences a first-year can repeat to a friend. */
export const JOIN_WHAT = {
  eyebrow: 'What we do',
  title: 'Three kinds of work, all of it real.',
  points: [
    {
      lead: 'Client mandates',
      text: 'Organisations bring us problems they have not solved. We research them, in the field if that is where the answer is, and hand back a decision they can act on.',
    },
    {
      lead: 'Our own products',
      text: 'We design and ship software that people actually use, then keep fixing it. LXOS is rolling out across the university right now.',
    },
    {
      lead: 'Published analysis',
      text: 'We take successful companies apart to work out why they really won, and publish the argument under our own names.',
    },
  ],
}

/**
 * The verticals. Every lead below is read off TEAM, so nobody is named as a
 * lead who does not hold that role on the roster.
 */
export const VERTICALS = [
  {
    id: 'consulting',
    name: 'Consulting',
    means:
      'A company gives us a problem they cannot solve, and we go and find the answer - in the field if that is where it is.',
    week: 'Client calls, interviews, site visits, building the recommendation, presenting it to the people who have to live with it.',
    leave:
      'Take a vague business problem and turn it into a decision someone can act on.',
    leads: ['Aryu Rao'],
    example: { label: 'Lakshadweep market feasibility', slug: 'lakshadweep-market-feasibility' },
  },
  {
    id: 'product',
    name: 'Product',
    means:
      'We design and build real software that real people use, then keep fixing it once they do.',
    week: 'Specs, design, writing code, shipping, watching how it gets used, fixing what breaks.',
    leave: 'Ship a working product and defend every decision inside it.',
    leads: ['Rishav Dewan', 'Tanish Garg'],
    example: { label: 'LXOS', slug: 'lxos', kind: 'product' },
  },
  {
    id: 'research',
    name: 'Research and analysis',
    means:
      'We take successful companies apart to work out why they actually won - not why their marketing says they won.',
    week: 'Teardowns, business-model work, market and financial analysis, writing the thesis up.',
    leave:
      'Read a company and explain its strategy better than its own marketing does.',
    leads: ['Dev Jindal', 'Hemanth Tenneti'],
    example: { label: 'Published analysis', href: '/blogs' },
  },
  {
    id: 'competitions',
    name: 'Competitions',
    means:
      'We enter national case competitions and hackathons against IITs and B-schools, and we go to win them.',
    week: 'Case prep, mock judging rounds, deck building, travelling to campuses to present.',
    leave: 'Structure and defend an argument in a hostile room, under a clock.',
    leads: ['Aradhya Tiwari'],
    example: { label: 'The competition record', href: '/join#competitions' },
  },
]

/**
 * What we teach. Named methods rather than virtues: every other club promises
 * leadership and teamwork. Each line here traces to work already on this site.
 *
 * The leads must strike anything we cannot honestly teach this year - a
 * newcomer discovering the syllabus was decorative is worse than a short list.
 */
export const TEACH = [
  {
    name: 'Structured problem solving',
    text: 'Issue trees, hypothesis-led analysis, and how to scope a question before touching any data.',
  },
  {
    name: 'The product teardown method',
    text: 'Ours, refined over 40+ breakdowns: user, business model, distribution, unit economics, and why it won.',
  },
  {
    name: 'Field research',
    text: 'Interview design, on-site study, sampling, and separating what people say from what they do.',
  },
  {
    name: 'Market and feasibility analysis',
    text: 'Sizing, competitive landscape, and the three-week study format we ran across Agatti and Amini.',
  },
  {
    name: 'Business models and unit economics',
    text: 'Where the money actually is in a business, and what has to be true for it to stay there.',
  },
  {
    name: 'Product development',
    text: 'Specs, design systems, role-based access, shipping - on the real stack behind LXOS and ARTH.',
  },
  {
    name: 'Decision briefs and writing',
    text: 'Separating evidence from recommendation, which turns out to be most of the job.',
  },
  {
    name: 'Presenting under pressure',
    text: 'Defending a thesis to a judge or a client who has no reason to be kind about it.',
  },
]

/** How we teach it. Ordered the way a new member meets each mechanism. */
export const HOW_WE_TEACH = [
  {
    name: 'You are put on live work early',
    text: 'Not observation. A named piece of a real mandate, with someone senior accountable alongside you.',
  },
  {
    name: 'Teardown sessions',
    text: 'The whole team takes a product apart and argues about it. This is where the method actually transfers.',
  },
  {
    name: 'Mentor sessions and guest lectures',
    text: 'Practitioners covering the parts no syllabus does - a healthcare CEO, an ex-BCG consultant, an Expedia PM, an AI architect, a former CBI investigator.',
  },
  {
    name: 'Competitions as pressure-testing',
    text: 'Your thinking meets a room with no incentive to be kind, on a deadline you do not control.',
  },
  {
    name: 'Debriefs',
    text: 'Every finished project gets pulled apart: what worked, what failed, what we would change. The learning is in the debrief, not the delivery.',
  },
]

/**
 * The rhythm, at four zoom levels. The block newcomers ask about most and
 * almost no club publishes, because publishing it means committing to real
 * numbers. `pending` entries wait on the leads - see SITE-SPLIT-PLAN.md §9.
 */
export const RHYTHM = [
  {
    span: 'A day',
    text: 'An evening on an active mandate: a call with the client or your vertical, a working session, and a piece of analysis that is yours to own.',
  },
  {
    span: 'A week',
    text: 'Team meeting, vertical stand-up, and a teardown night.',
    pending: 'Exact meeting day and the honest weekly hour range - to be confirmed by the vertical leads.',
  },
  {
    span: 'A month',
    text: 'One project milestone, one teardown published, one mentor session, plus competition prep when a deadline is close.',
  },
  {
    span: 'A semester',
    text: 'Intake and onboarding, at least one live mandate, at least one competition, one published piece, and the debrief cycle at the end of it.',
  },
]

/** How to get in. Review dates are pending until the leads set the calendar. */
export const INTAKE = {
  eyebrow: 'How to get in',
  title: 'By referral, and by application.',
  body:
    'A referral from a current member moves you forward a step. Not having one disqualifies nobody - every application gets read.',
  steps: [
    {
      label: 'Apply',
      text: 'The form below. Six fields, one screen, no CV and no portfolio.',
    },
    {
      label: 'A conversation',
      text: 'A short conversation with the vertical you picked, about something you have built or taken apart. We are listening for how you think, not what you already know.',
    },
    {
      label: 'Core team review',
      text: 'The core team reviews together and comes back either way, with a reason.',
    },
  ],
  pending: 'Review dates for the next two intakes - to be published once the core team sets the calendar.',
  formHref: null,
  formNote:
    'Hosted form goes here at launch (Tally or Google Forms embed, so no applicant data sits on this site). Until it is created, applications come in by email.',
}

export const JOIN_FAQ = [
  {
    q: 'How much time does it take?',
    a: 'Enough that it will show up in your week. The honest hour range is being confirmed by the vertical leads rather than guessed at here.',
  },
  {
    q: 'Which years can apply?',
    a: 'Any year. Most members join in their first or second year, and interest counts for more than how long you have been on campus.',
  },
  {
    q: 'I am not a business student. Does that matter?',
    a: 'No. Product and engineering work needs builders, and teardowns need people who think in systems. Two of the four verticals are more technical than commercial.',
  },
  {
    q: 'I have never done consulting or shipped anything. Should I still apply?',
    a: 'Yes. Nobody here started with a portfolio. The form asks for one thing you have built or taken apart, and a class project, a side project or a strong opinion about a product all count.',
  },
  {
    q: 'Do I have to pick a vertical straight away?',
    a: 'No. Pick the one you are most curious about, say so in the form, and you can move once you have seen the work up close.',
  },
  {
    q: 'What happens if I am not taken this time?',
    a: 'You get told why, and you can apply again at the next intake. Nobody is permanently out.',
  },
]

/* ==========================================================================
   Recognition, for the client side
   --------------------------------------------------------------------------
   The competition record without the photography. Eleven frames of young people
   holding trophies in college corridors is the loudest "these are students"
   signal we have, and on the client path it works against the work. The record
   itself is real and stays; the gallery moves to /join, where it is an asset.
   ========================================================================== */

export const RECOGNITION = {
  eyebrow: 'Recognition',
  title: 'The thinking was judged before a client paid for it.',
  body:
    'Competitions are where a thesis meets a room with no reason to be kind about it. These are the rooms.',
  rooms: [
    'Smart India Hackathon',
    'BITSOM',
    'IIT Roorkee',
    "Masters' Union",
    'Venture Varsity',
    'BITS Pilani',
  ],
  figures: [
    { value: '20+', label: 'Competitions won' },
    { value: '50+', label: 'Competitions entered' },
  ],
  note:
    'Full record, with photography, on the membership site.',
}

/* ==========================================================================
   Blog tracks (/blogs)
   --------------------------------------------------------------------------
   Four editorial tracks, per SEO-PLAYBOOK §8. Existing pieces live on Medium
   and LinkedIn; each keeps its outbound link until it is migrated here with the
   canonical corrected, so no post is claimed as ours-on-our-domain before it is.
   ========================================================================== */

export const BLOG_TRACKS = [
  {
    slug: 'product-breakdowns',
    name: 'Product breakdowns',
    blurb:
      'A real product decision, taken apart: the user, the business model, the distribution, and why it worked.',
    kinds: ['Teardown', 'Breakdown', 'Analysis'],
  },
  {
    slug: 'field-notes',
    name: 'Consulting field notes',
    blurb:
      'Method from live mandates, without the confidential parts: how a study was structured, what changed on the ground.',
    kinds: ['Field note'],
  },
  {
    slug: 'playbooks',
    name: 'Operating playbooks',
    blurb: 'Reusable methods we have actually used, written so someone else can run them.',
    kinds: ['Playbook'],
  },
  {
    slug: 'business-models',
    name: 'Business model analysis',
    blurb:
      'Indian operating context, distribution, unit economics and execution - where the money really is.',
    kinds: ['Business model', 'Note'],
  },
]
