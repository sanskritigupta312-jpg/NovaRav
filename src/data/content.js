// ─────────────────────────────────────────────────────────────
// SITE CONTENT
// All copy lives here so it's easy to find and edit in one place.
// Replace the placeholder items (marked below) with real details
// before you launch — search this file for "PLACEHOLDER".
// ─────────────────────────────────────────────────────────────

export const brand = {
  name: 'Novarav',
  tagline: 'Digital Growth Agency',
  founder: 'Dhruv Verma',
  founderPortfolio: 'https://dhruv-portfolio-one-tau.vercel.app/',
  gmbUrl: 'https://share.google/jCASUfsyUQCPlCWhp',
  // PLACEHOLDER — swap in the real inbox / phone / WhatsApp number
  email: 'marketmindsenquiry@gmail.com',
  // PLACEHOLDER — free access key from https://web3forms.com (takes ~1 minute,
  // just your email, no account needed). Powers the real contact form submission.
  web3formsAccessKey: '1b4686c9-7030-4146-8fda-fea550b4c742',
  phoneDisplay: '+91 87078 58634',
  phoneHref: '+918707858634',
  whatsappNumber: '918707858634', // digits only, country code first, no +
  whatsappDefaultMessage: "Hi Novarav — I'd like to talk about a project.",
  address: 'Lucknow, UP, India',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/market.minds001?igsh=aG5jM2tsY25rYnpy' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Twitter / X', href: 'https://twitter.com' },
  ],
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Approach', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const heroContent = {
  eyebrow: 'Digital Marketing & Growth Agency',
  headlineTop: 'Attention is',
  headlineGold: 'earned,',
  headlineBottom: 'not bought.',
  sub: "We build brands, websites and performance campaigns for companies who'd rather be remembered than just seen. Strategy‑first, craft‑obsessed, results‑accountable.",
  ctaPrimary: { label: 'Start a project', to: '/contact' },
  ctaSecondary: { label: 'See our approach', to: '/work' },
  marquee: [
    'Brand Strategy',
    'Performance Marketing',
    'SEO',
    'Web Design & Development',
    'Social Media',
    'Content & Video',
    'Paid Media',
    'Analytics',
  ],
};

export const services = [
  {
    id: 'brand-strategy',
    icon: 'Compass',
    number: '01',
    title: 'Brand Strategy',
    short: 'Positioning, voice and identity systems that make a brand instantly recognisable.',
    long: "Before a single ad runs, we get precise about who you're for, what you stand for, and why anyone should care. The output is a positioning and identity system — name, voice, visual language — that everything else gets built on.",
    deliverables: ['Brand positioning', 'Naming & messaging', 'Visual identity systems', 'Brand guidelines'],
  },
  {
    id: 'web-design',
    icon: 'LayoutTemplate',
    number: '02',
    title: 'Web Design & Development',
    short: 'Fast, accessible websites engineered to convert attention into action.',
    long: 'We design and build marketing sites and web apps that load quickly, read clearly and guide visitors toward one clear next step. Every project ships responsive, accessible and built for measurable conversion — not just good looks.',
    deliverables: ['UI/UX design', 'React & CMS builds', 'Landing pages', 'Web performance & SEO'],
  },
  {
    id: 'seo',
    icon: 'TrendingUp',
    number: '03',
    title: 'Search Engine Optimisation',
    short: 'Technical, content and authority SEO built for compounding organic growth.',
    long: 'SEO with us starts with technical health, then content built around real search intent, then authority. No shortcuts, no rented traffic — just visibility that keeps working long after the invoice is paid.',
    deliverables: ['Technical audits', 'Keyword & content strategy', 'On-page optimisation', 'Local SEO / GMB'],
  },
  {
    id: 'performance-marketing',
    icon: 'Target',
    number: '04',
    title: 'Performance Marketing',
    short: 'Paid campaigns across Meta, Google & LinkedIn, run against real business metrics.',
    long: "We plan, launch and optimise paid campaigns with one job: efficient, repeatable customer acquisition. Every campaign is tied back to CAC, ROAS and pipeline — not vanity clicks.",
    deliverables: ['Meta & Google Ads', 'LinkedIn campaigns', 'Creative testing', 'Funnel & conversion tracking'],
  },
  {
    id: 'social-content',
    icon: 'Sparkles',
    number: '05',
    title: 'Social & Content',
    short: 'Editorial calendars, short-form video and content that sounds like your brand.',
    long: 'From content pillars to publishing calendars to short-form video, we help brands show up consistently and sound unmistakably like themselves across every platform that matters.',
    deliverables: ['Content strategy', 'Short-form video & reels', 'Community management', 'Influencer collaborations'],
  },
  {
    id: 'analytics',
    icon: 'BarChart3',
    number: '06',
    title: 'Analytics & Reporting',
    short: 'Dashboards and reporting that tell you what actually moved the number.',
    long: "Marketing without measurement is a guess. We set up clean tracking and build dashboards that show exactly what's working, so budget always follows performance.",
    deliverables: ['Analytics setup', 'Dashboards & reporting', 'Attribution modelling', 'Monthly growth reviews'],
  },
];

export const process = [
  {
    number: '01',
    title: 'Discover',
    desc: "We start with your business, not a template — audience, competitors, category, constraints. Two weeks of real research before a single deliverable.",
  },
  {
    number: '02',
    title: 'Strategy',
    desc: 'Positioning, channel plan and a 90-day roadmap you can see, question and sign off on before any budget moves.',
  },
  {
    number: '03',
    title: 'Build',
    desc: 'Brand, site and campaign assets get built in the open, with weekly check-ins — no disappearing for a month and resurfacing with a surprise.',
  },
  {
    number: '04',
    title: 'Launch',
    desc: 'A coordinated go-live across every channel, with tracking already in place so day one has data, not guesswork.',
  },
  {
    number: '05',
    title: 'Grow',
    desc: 'Monthly reporting and iteration cycles. We keep what compounds, cut what doesn’t, and tell you plainly which is which.',
  },
];

export const differentiators = [
  {
    title: 'Strategy before spend',
    desc: 'We refuse to run a single ad or write a line of copy before the positioning is right. It saves clients far more than it costs.',
  },
  {
    title: 'One senior team',
    desc: "You work directly with the people doing the work — no account-manager relay race between you and the strategist.",
  },
  {
    title: 'Plain-language reporting',
    desc: 'Monthly reports written for a founder, not a media planner. What worked, what didn’t, what we’re doing next.',
  },
  {
    title: 'No lock-in contracts',
    desc: "We earn the right to keep working with you every month. If the results aren't there, you're free to walk.",
  },
];

// PLACEHOLDER — replace with real client quotes before launch.
export const testimonials = [
  {
    quote:
      "Novarav treated our launch like it was their own company. The strategy work upfront made every campaign after it easier to run.",
    name: 'Founder',
    company: 'D2C Wellness Brand — sample quote, replace before launch',
  },
  {
    quote:
      'Clear reporting, no jargon, and they say no to work that doesn’t serve the goal. Rare in this industry.',
    name: 'Marketing Lead',
    company: 'B2B SaaS Company — sample quote, replace before launch',
  },
  {
    quote:
      'Our new site finally looks like the brand we actually are. Enquiries were up within the first month of launch.',
    name: 'Co-founder',
    company: 'Hospitality Group — sample quote, replace before launch',
  },
];

export const founderBio = {
  name: 'Dhruv Verma',
  role: 'Founder & Creative Director',
  paragraphs: [
    "Dhruv started Novarav on a simple frustration: most agencies sell activity, not outcomes. He built Novarav to be judged the way clients actually judge marketing — by whether it moved the number that mattered.",
    'He leads strategy and creative direction on every account personally, and still reviews every brief before it leaves the building — a habit the studio has kept as it’s grown.',
  ],
  portfolioLabel: 'View product & design portfolio',
};

export const faqs = [
  {
    q: 'What size of business do you work with?',
    a: 'Mostly funded startups, D2C brands and established SMEs who are ready to invest in strategy, not just execution. If you’re unsure whether you’re a fit, ask — we’ll tell you honestly.',
  },
  {
    q: 'How long before we see results?',
    a: 'Paid media shows signal within weeks. SEO and brand work compound over 3–6 months. We’ll give you a realistic timeline for your specific goals in the first strategy call, not a generic promise.',
  },
  {
    q: 'Do you require long-term contracts?',
    a: 'No. We work in monthly cycles and earn the right to continue every month through results, not a signature on a 12-month contract.',
  },
  {
    q: 'Do you work with businesses outside India?',
    a: 'Yes — we work with clients across time zones and run every relationship on scheduled calls, shared dashboards and async updates, so distance is rarely a real constraint.',
  },
];
