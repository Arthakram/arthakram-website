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

export const NAV = [
  { id: 'work', label: 'Client work' },
  { id: 'products', label: 'Products' },
  { id: 'writing', label: 'Writing' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'mentors', label: 'Mentors' },
  { id: 'team', label: 'Team' },
]

// Brochure cover, p1
export const HERO = {
  titleLines: ['Turning classroom', 'learnings into', 'boardroom impact'],
  markWord: 'boardroom',
  lede:
    "India's top companies are built by people who understand user behavior, business models, and strategic frameworks — the kind of thinking that turns ideas into billion-dollar outcomes.",
  claim: "This is Rishihood's execution powerhouse.",
  // co-brand line under the hero actions, mirroring the brochure cover which
  // sets the Arthakram lockup beside the Rishihood University mark
  affiliation: 'A student-led club at',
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
 * p6 — figures printed on the brochure's product-breakdown page, except
 * "Products shipped", which the club supplied directly.
 * Ordered so the band leads with what was built and delivered. Competition
 * results are real and stay on the page, but they are the last two cells
 * rather than the headline.
 */
export const STATS = [
  { value: 10, suffix: '+', label: 'Products shipped' },
  { value: 4, suffix: '+', label: 'Client projects' },
  { value: 30, suffix: '+', label: 'Product breakdowns' },
  { value: 7, suffix: '+', label: 'Case studies' },
  { value: 50, suffix: '+', label: 'Competitions entered' },
  { value: 15, suffix: '+', label: 'Competitions won' },
]

// p3 — the "ideal learner" spread
export const POSITIONING = {
  eyebrow: 'Who this is for',
  title:
    "If building products and solving real business problems excites you, you're in the right place.",
  body: 'At Arthakram we study products, take them apart, and build the strategy back up from first principles. Then we ship: our own products, and the mandates clients bring us.',
  learnerTitle: 'The ideal learner',
  learner:
    'You want to decode how Blinkit scaled overnight, how Notion became a cult product, or how Meesho cracked tier-2 India. You want to compete at IITs and top B-schools and actually win. You want to work on live consulting projects with real companies, learn from BCG and McKinsey consultants, and build a portfolio that makes you unforgettable.',
  kicker: 'If your instinct says "Let\'s figure out how this works," welcome to Arthakram.',
}

// p5 — "Consulting in action". Metrics quoted exactly as printed.
export const WORK = [
  {
    id: 'apollo',
    client: 'Apollo MedSkills Limited',
    logo: '/logos/apollo-medskills.png',
    type: 'Outreach & Digital Marketing',
    status: 'Delivered',
    note: "Arthakram's first commercial engagement",
    body:
      "As Arthakram's first commercial engagement, we delivered a comprehensive strategy to scale Apollo's healthcare skilling programs across North India. Our team implemented a dual-track strategy that combined technical SEO, website audits, and strategic backlink development with high-impact physical marketing campaigns and regional awareness programs.",
    metrics: [
      { value: '+7%', label: 'Organic traffic' },
      { value: '+13%', label: 'Conversion rate' },
    ],
    photo: '/work/apollo-outreach',
    photoAlt: 'Arthakram members running an on-ground Apollo MedSkills awareness campaign',
  },
  {
    id: 'lakshadweep',
    client: 'Lakshadweep Government',
    logo: '/logos/lakshadweep-tourism.png',
    type: 'Market Analysis & Strategy',
    status: 'Delivered',
    note: 'With the Deputy Collector cum CEO (DANICS)',
    body:
      'Working closely with the Deputy Collector cum CEO (DANICS), our team conducted a 3 week on-site feasibility study across Agatti and Amini Islands. We analyzed the shifting tourism landscape post-private acquisitions and identified a massive opportunity in the Sustainable Coir Industry, modeling a B2B supply chain with an expected 18% profit margin. We also pioneered a proposal for gamified, local-language education platforms to bypass existing language barriers.',
    metrics: [
      { value: '3 wks', label: 'On-site study' },
      { value: '18%', label: 'Expected margin' },
    ],
    photo: '/work/lakshadweep-field',
    photoAlt: 'Arthakram team on site in Lakshadweep with local coir producers',
  },
  {
    id: 'renewlium',
    // Logo artwork reads RENEWLIUM; the brochure body text spells it
    // "Renewelium". The company's own mark is used here.
    client: 'Renewlium',
    logo: '/logos/renewlium.png',
    type: 'Supply Chain Strategy',
    status: 'In progress',
    note: 'Nationwide E20 fuel transition',
    body:
      'Arthakram is advising Renewlium on the nationwide transition toward E20 Fuel production. We are conducting end-to-end supply chain analysis for Used Cooking Oil (UCO) procurement and its transesterification into high-grade biofuel. Our mandate involves evaluating the feasibility of establishing modular production plants across North-Eastern India. Developing a cost-optimization model and strategic roadmap ensures operational efficiency and commercial viability for supply to Oil Marketing Companies and private stakeholders.',
    metrics: [
      { value: 'E20', label: 'Fuel mandate' },
      { value: 'NE India', label: 'Plant feasibility' },
    ],
    photo: '/work/renewlium-supply',
    photoAlt: 'Cargo shipping in the Renewlium used-cooking-oil supply chain analysis',
  },
]

// p6 — products the club has broken down. Order and identity taken from the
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

// pp8-9 — competition and event photography. Captions come from the brochure's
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
 * GitHub metadata and README — none of it is written from scratch.
 * `mark` is only set where the project ships a real logo of its own.
 */
export const PRODUCTS = [
  {
    id: 'lxos',
    name: 'LXOS',
    tag: 'Learner Experience OS',
    mark: null,
    lang: 'Next.js · MongoDB',
    status: 'Rolling out campus-wide',
    featured: true,
    body:
      'A learner-management platform for running clubs, clans and extracurricular activities — events and calendars, room bookings, club and clan budgets with health indicators, a clan leaderboard, and role-based access for admins, the LX team, club heads and finance.',
    // Supplied by the club: campus-wide rollout across Rishihood, endorsed by
    // the COO. Rishihood runs six schools on a 25-acre Sonipat campus.
    note: 'Being implemented campus-wide across Rishihood University. Endorsed by Soumya Aggarwal, COO.',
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
    // Repository owner, so the credit is a matter of record.
    builder: {
      name: 'Neelanshu Karn',
      role: 'Built LXOS',
      photo: '/people/neelanshu-karn',
      href: 'https://www.linkedin.com/in/neelanshu-karn',
    },
  },
  {
    id: 'arth',
    name: 'ARTH',
    tag: 'Tax gap intelligence',
    mark: '/products/arth.svg',
    lang: 'Dart · Android',
    status: 'Controlled beta',
    body:
      'An Android money workspace for early-career salaried Indians. It starts at the offer letter and payslip rather than a generic budget: check that pay matches what was promised, keep reimbursement evidence ready, surface repeat work costs, and test a major life decision before committing to it.',
    tagline: 'Not a rupee less. Not a rupee more.',
    repo: 'https://github.com/rish106-hub/ARTH',
    site: 'https://arth-website.vercel.app',
    shot: '/products/arth-shot',
    shotAlt: 'The ARTH tax journey screen',
  },
  {
    id: 'gitrescue',
    name: 'GitRescue',
    tag: 'Git without the panic',
    mark: null,
    lang: 'TypeScript · VS Code',
    status: 'On the VS Code Marketplace',
    body:
      'A VS Code and Cursor companion for people who use Git without wanting to memorise it. It treats detached HEAD, mid-rebase, diverged branches and overwrite warnings as product states rather than puzzles: it detects the state, explains the risk in plain English, and routes to a tested handler.',
    repo: 'https://github.com/rish106-hub/gitdoc',
    site: 'https://marketplace.visualstudio.com/items?itemName=rish106-hub.git-rescue',
    shot: '/products/gitrescue-shot',
    shotAlt: 'The GitRescue VS Code Marketplace banner',
  },
  {
    id: 'leadline',
    name: 'LeadLine',
    tag: 'WhatsApp lead capture',
    mark: null,
    lang: 'JavaScript · Chrome',
    status: 'v1.1.0 stable',
    body:
      'A Chrome extension that pulls a customer’s name, number and message context straight out of a WhatsApp Web chat and writes it to a Google Sheet in one click, with a review step before saving. Data stays in the user’s own Drive.',
    repo: 'https://github.com/rish106-hub/Leadline',
    site: 'https://ir76825e.insforge.site',
  },
  {
    id: 'voca',
    name: 'Voca',
    tag: 'In development',
    mark: null,
    lang: null,
    status: 'Not yet public',
    // The club named Voca as one of its products but supplied no repository or
    // site, and there is no public Arthakram-linked Voca to point at. Listed
    // without a link rather than pointed at an unrelated project of the same
    // name. See handoff.md.
    body:
      'An Arthakram product in development. Details and a public link to follow.',
    repo: null,
    site: null,
  },
]

/**
 * Writing. The Medium pieces are the club's long-form product breakdowns; the
 * titles, dates and URLs are read from the author's Medium profile. The
 * LinkedIn items are shorter analysis posts read from the Arthakram company
 * page — LinkedIn does not expose stable per-post URLs to us, so they link to
 * the company feed.
 */
export const WRITING = [
  {
    kind: 'Breakdown',
    title: 'Beyond the 10-minute delivery: 5 counter-intuitive truths reshaping Indian retail',
    blurb:
      'The daily question for the modern Indian consumer has moved from where to shop to how much a saved ten minutes is actually worth.',
    date: '29 Jan 2026',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/beyond-the-10-minute-dash-5-counter-intuitive-truths-reshaping-indian-retail-a3837f8e54b6',
  },
  {
    kind: 'Breakdown',
    title: 'Breaking down PW: building a billion-dollar edtech empire in Bharat',
    blurb:
      'How PhysicsWallah turned a YouTube channel into national edtech infrastructure, and what the unit economics actually look like.',
    date: '25 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/breaking-down-pw-building-a-billion-dollar-edtech-empire-in-bharat-3db11f8f1fde',
  },
  {
    kind: 'Breakdown',
    title: 'Breaking down Stage OTT: India’s hyperlocal OTT market',
    blurb:
      'The shifting epicentre of Indian digital entertainment, and why dialect-first content is a distribution strategy rather than a genre.',
    date: '20 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/breaking-down-stage-ott-indias-hyperlocal-ott-market-2433adb8e59b',
  },
  {
    kind: 'Breakdown',
    title: 'How Kuku FM unlocked India’s vernacular audio market',
    blurb:
      'The sound of a new India: what Kuku FM understood about paid audio that the incumbents did not.',
    date: '9 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/how-kuku-fm-unlocked-indias-vernacular-audio-market-2e34f6e0f56b',
  },
  {
    kind: 'Breakdown',
    title: 'Decoding Meesho’s ultra-efficient, merchant-first strategy',
    blurb:
      'When the conversation turns to building for Bharat it usually turns to Meesho. This is the merchant side of that machine.',
    date: '4 Nov 2025',
    where: 'Medium',
    href: 'https://medium.com/@rishavdewan10/decoding-meeshos-ultra-efficient-merchant-first-strategy-c9ecbb640816',
  },
  {
    kind: 'Field note',
    title: 'The AI adoption gap',
    blurb:
      '57% of enterprises have AI somewhere in a core process; roughly 11% report hitting the goal they bought it for. The gap is workflow redesign, not tool selection.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
  {
    kind: 'Field note',
    title: 'How Asian Paints built its moat',
    blurb:
      'Market expansion and predictive logistics, rather than an aggressive fight for share — a moat built out of distribution discipline.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
  {
    kind: 'Field note',
    title: 'Zepto and the second act of quick commerce',
    blurb:
      'From delivery logistics to behavioural data and demand discovery. The delivery promise was the acquisition channel, not the product.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
  {
    kind: 'Field note',
    title: 'When the user and the payer are different people',
    blurb:
      'Stakeholder feedback gets complicated the moment the person using the product is not the person buying it. Children’s products make the problem obvious.',
    where: 'LinkedIn',
    href: 'https://in.linkedin.com/company/arthakram',
  },
]

// p4 — "Guest lectures from industry leaders", plus the club's standing mentors.
// The three added entries were supplied by the club; LinkedIn blocks automated
// fetching (HTTP 999), so their roles are recorded as supplied or as confirmed
// by public reporting, and none of them has a photograph on the site.
export const MENTORS = [
  {
    name: 'Dr. Srinivasa Rao Pulijla',
    role: 'CEO, Apollo MedSkills',
    photo: '/people/srinivasa-rao-pulijla',
    body:
      'Dr. Pulijala provided an in-depth immersion into the Indian healthcare sector. He mentored the team on the nuances of skill development programs and the strategic requirements for upscaling healthcare initiatives. His insights into industry dynamics were instrumental in helping us understand how to solve large-scale, real-world problems.',
  },
  {
    name: 'Anuj Guruwara',
    role: 'Orator & Communication Coach',
    photo: '/people/anuj-guruwara',
    body:
      'Effective consulting is as much about communication as it is about data. Anuj Guruwara trained our team in the art of the pitch, teaching us how to transform complex ideas into appealing, persuasive narratives. His sessions focused on how to impress stakeholders and deliver presentations that are both easy to digest and impossible to ignore.',
  },
  {
    // Heading spelling from p4; the body text of the same page also renders it
    // "Arakesh" / "Aarakesh". The heading is used.
    name: 'Aaraksh Venkataraman',
    role: 'Former Consultant, BCG',
    photo: '/people/aaraksh-venkataraman',
    body:
      'Drawing from his experience at Boston Consulting Group, Aaraksh taught us the core principles and frameworks that define global consulting. From choosing the right framework for a specific industry to understanding the fundamental purpose of a consultant, he equipped the team with a systematic, professional approach to problem solving.',
  },
  {
    name: 'Ankit Goswami',
    // Title as captioned on the club's own interview graphic. Public sources
    // render it as "Senior Global Product Manager"; the club's caption is used.
    role: 'Product Leader, Expedia Group',
    photo: '/people/ankit-goswami',
    fit: 'photo',
    href: 'https://www.linkedin.com/in/ankit-goswami/',
    body:
      'Over a decade in product across adtech, fintech, traveltech, e-commerce and telecom, including a spell at Amazon, and now building e-commerce products at Expedia Group. He also teaches on Airtribe’s product management course, and brings our members the part of the craft that only shows up once a product has real users.',
  },
  {
    name: 'V. V. Lakshminarayana',
    // Public reporting: 1990-batch IPS officer, former Joint Director of the
    // CBI, led the Satyam investigation as a DIG-rank officer.
    role: 'Former Joint Director, CBI',
    photo: '/people/vv-lakshminarayana',
    fit: 'photo',
    href: 'https://en.wikipedia.org/wiki/V._V._Lakshminarayana',
    body:
      'The officer who investigated the Satyam scandal, India’s largest corporate accounting fraud, and went on to serve as Joint Director of the CBI. He works with our members on the unglamorous half of diligence: how financial statements are made to lie, and what an investigator actually looks for before accusing anyone of anything.',
  },
  {
    name: 'Sahil Agarwal',
    // Role as supplied by the club; LinkedIn could not be fetched to verify.
    // Not to be confused with Sahil Aggarwal, CEO of Rishihood University,
    // who appears in the testimonials section — different person.
    role: 'AI Architect',
    photo: '/people/sahil-agarwal',
    // Square headshot rather than a background-removed cutout, so it is framed
    // as a photograph instead of being bottom-anchored on the gradient.
    fit: 'photo',
    href: 'https://in.linkedin.com/in/sahil-agarwalaiarchitect',
    body:
      'Works with the club on where machine learning genuinely belongs in a product and where it is an expensive way to avoid a decision — architecture, evaluation, and the difference between a demo that impresses a room and a system that survives production.',
  },
]

// p7 — "Endorsements from visionaries"
export const ENDORSEMENTS = [
  {
    name: 'Prof. Shobhit Mathur',
    role: 'Vice Chancellor, Rishihood University',
    photo: '/people/shobhit-mathur',
    quote:
      "Arthakram's focus on first-principles thinking, structured problem-solving, and outcome orientation. The consistent use of strategic frameworks, exposure to high-stakes projects, and strong performance across national competitions — Arthakram exemplifies what a future centric university club should aspire to be. It treats product thinking and consulting as applied disciplines.",
  },
  {
    name: 'Sahil Aggarwal',
    role: 'CEO, Rishihood University',
    photo: '/people/sahil-aggarwal',
    quote:
      'I firmly believe that the best learning happens when peers lead each other toward real-world problem-solving. The Arthakram Consulting Club at Rishihood University is doing exactly that — providing our learners with invaluable, hands-on exposure to consulting and collaboration. I wholeheartedly wish them continued success as they empower learners to grow and excel.',
  },
  {
    name: 'Soumya Aggarwal',
    role: 'COO, Rishihood University',
    photo: '/people/soumya-aggarwal',
    quote:
      'Arthakram stands as a powerful example of what student-led initiatives can achieve when guided by purpose. It has not only created a platform for learners to engage with real-world consulting challenges but has also nurtured critical thinking and professional discipline among students. I deeply appreciate the team’s commitment to excellence and their drive to create impact both within and beyond the university.',
  },
]

// p10 — "Heart of Arthakram". Every photograph-to-name mapping was verified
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

// p11 — the two ways in
export const TRACKS = [
  {
    id: 'partner',
    eyebrow: 'For organisations',
    title: 'Partner with us',
    body:
      'Arthakram provides organizations with rigorous, impactful consulting services. Our team has the professional bandwidth to handle end-to-end project cycles, offering expertise that spans across Strategic Planning, Market Analysis, and Operational Excellence. We deliver data-backed solutions that address complex business challenges with precision and fresh perspectives.',
    stepsTitle: 'Our engagement process',
    steps: [
      {
        label: 'Contact',
        text: 'Contact us via email to discuss your organizational goals and the specific challenges you wish to address.',
      },
      {
        label: 'Project delivery',
        text: 'Our consultants execute the mandate with full dedication, providing insights and strategies that drive tangible growth and efficiency.',
      },
    ],
    cta: {
      label: 'Email the club',
      href: 'mailto:arthakram@rishihood.edu.in?subject=Consulting%20enquiry',
    },
  },
  {
    id: 'join',
    eyebrow: 'For students',
    title: 'Join the community',
    body:
      'We prioritize individuals who possess passion for learning and a commitment to supporting their peers. Our community thrives on the relationships we build today, ensuring that as we transition into our careers, we move forward as a cohesive and powerful network of colleagues.',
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
  },
]

export const CAPABILITIES = ['Strategic Planning', 'Market Analysis', 'Operational Excellence']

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
