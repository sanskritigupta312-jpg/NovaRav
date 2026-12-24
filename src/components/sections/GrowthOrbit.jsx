import { useId } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Compass,
  Megaphone,
  MousePointerClick,
  Search,
  Target,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import RevealOnScroll from '../ui/RevealOnScroll';
import { brand } from '../../data/content';
import { useTheme } from '../../hooks/useTheme';

const PILLARS = [
  {
    id: 'seo',
    label: 'SEO',
    title: 'Search Engine Optimization',
    desc: 'We help your site rank higher on Google so more customers find you naturally.',
    icon: Search,
  },
  {
    id: 'sem',
    label: 'SEM',
    title: 'Search Engine Marketing',
    desc: 'We run Google and Bing ads to bring ready-to-buy customers straight to your business.',
    icon: MousePointerClick,
  },
  {
    id: 'paid-media',
    label: 'Paid Media',
    title: 'Performance Marketing',
    desc: 'Smart paid ads on Meta, Google and LinkedIn focused on getting real sales.',
    icon: Target,
  },
  {
    id: 'branding',
    label: 'Branding',
    title: 'Brand Strategy',
    desc: 'Clear logo, design and voice so people know and trust your brand.',
    icon: Compass,
  },
  {
    id: 'marketing',
    label: 'Marketing',
    title: 'Social & Content Marketing',
    desc: 'Posts, reels and creative campaigns that keep your audience engaged every week.',
    icon: Megaphone,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    title: 'Analytics & CRO',
    desc: 'Simple reports and testing so you know what works and where to spend.',
    icon: BarChart3,
  },
];

// Clean inline vector brand marks so every orbiting planet loads instantly at infinite resolution
function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.8-.07-1.6-.21-2.36H12v4.47h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.73z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.58 1.8l3.44-3.44C17.95 1.18 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}

function MetaMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M3.2 15.5c0-3.2 1.6-6.8 3.7-6.8 1.6 0 2.9 1.7 5.1 5.1 2.2 3.4 3.5 5 5.1 5 2.1 0 3.7-2.5 3.7-5.5 0-3-1.6-6.6-3.7-6.6-1.6 0-2.9 1.6-5.1 5-2.2 3.5-3.5 5.2-5.1 5.2-2.1 0-3.7-2.4-3.7-5.4Z"
        stroke="#0866FF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramMark() {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`ig-${id}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="48%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={`url(#ig-${id})`} strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.3" stroke={`url(#ig-${id})`} strokeWidth="2.1" />
      <circle cx="17.2" cy="6.8" r="1.2" fill={`url(#ig-${id})`} />
    </svg>
  );
}

function YouTubeMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
      <polygon points="10,8.7 16,12 10,15.3" fill="#FFFFFF" />
    </svg>
  );
}

function ChatGPTMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <circle cx="12" cy="12" r="3.4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4.1" transform="rotate(0 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4.1" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4.1" transform="rotate(120 12 12)" />
    </svg>
  );
}

function GeminiMark() {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <defs>
        <linearGradient id={`gm-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="50%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#gm-${id})`}
        d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12c-6.1.7-9.8 4.4-10.5 10.5C11.3 16.4 7.6 12.7 1.5 12 7.6 11.3 11.3 7.6 12 1.5Z"
      />
    </svg>
  );
}

function ClaudeMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#D97757"
        d="M12 2.2l1.45 6.4 5.95-2.75-3.6 5.45L22 12l-6.2.7 3.6 5.45-5.95-2.75L12 21.8l-1.45-6.4-5.95 2.75 3.6-5.45L2 12l6.2-.7-3.6-5.45 5.95 2.75L12 2.2Z"
      />
    </svg>
  );
}

function GoogleCloudMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="#4285F4" d="M18.6 17.5H7.2a4.7 4.7 0 0 1-.8-9.33A5.8 5.8 0 0 1 17.7 9.6a3.96 3.96 0 0 1 .9 7.9Z" />
      <path fill="#34A853" d="M7.2 17.5h4.8v-3.1H7.2a1.55 1.55 0 0 1 0-3.1h.6V8.2a4.7 4.7 0 0 0-.6 9.3Z" />
      <path fill="#FBBC05" d="M18.6 17.5h-6.6v-3.1h6.6a1.55 1.55 0 0 0 0-3.1h-.9V9.6a3.96 3.96 0 0 1 .9 7.9Z" />
      <path fill="#EA4335" d="M12 3.8a5.8 5.8 0 0 0-5.6 4.37l2.9.83A2.8 2.8 0 0 1 14.8 9.6h2.9A5.8 5.8 0 0 0 12 3.8Z" />
    </svg>
  );
}

function AnalyticsMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="15.5" y="3.5" width="4.5" height="17" rx="2.2" fill="#E37400" />
      <rect x="9.8" y="9.5" width="4.5" height="11" rx="2.2" fill="#F9AB00" />
      <circle cx="6.2" cy="18.2" r="2.3" fill="#F9AB00" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M8 10.2v7.3H5.6v-7.3H8Zm.15-2.3a1.38 1.38 0 1 1-2.76 0 1.38 1.38 0 0 1 2.76 0ZM18.4 17.5H16v-3.8c0-.9-.32-1.52-1.13-1.52-.62 0-.98.42-1.15.82-.06.14-.07.34-.07.54v3.96h-2.4s.03-6.42 0-7.3h2.4v1.04c.32-.49.89-1.19 2.16-1.19 1.58 0 2.59 1.04 2.59 3.26v4.19Z"
      />
    </svg>
  );
}

const INNER_PLANETS = [
  { name: 'Google', angle: 0, Component: GoogleMark },
  { name: 'Meta', angle: 90, Component: MetaMark },
  { name: 'Instagram', angle: 180, Component: InstagramMark },
  { name: 'YouTube', angle: 270, Component: YouTubeMark },
];

const OUTER_PLANETS = [
  { name: 'ChatGPT', angle: 0, Component: ChatGPTMark },
  { name: 'Gemini', angle: 60, Component: GeminiMark },
  { name: 'Claude AI', angle: 120, Component: ClaudeMark },
  { name: 'Google Cloud', angle: 180, Component: GoogleCloudMark },
  { name: 'Google Analytics', angle: 240, Component: AnalyticsMark },
  { name: 'LinkedIn', angle: 300, Component: LinkedInMark },
];

function PlanetBadge({ name, Component, angle, radiusPct, duration, reverse }) {
  const rad = (angle * Math.PI) / 180;
  const left = 50 + radiusPct * Math.cos(rad);
  const top = 50 + radiusPct * Math.sin(rad);

  return (
    <div
      style={{ left: `${left}%`, top: `${top}%` }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
    >
      {/* Counter-rotate so every brand logo stays upright while orbiting like a planet */}
      <motion.div
        animate={{ rotate: reverse ? 360 : -360 }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        <div
          title={name}
          aria-label={name}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/45 bg-white text-black shadow-[0_6px_18px_-4px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:scale-125 dark:border-gold-400/50 dark:bg-[#141311] dark:text-white sm:h-11 sm:w-11"
        >
          <Component />
        </div>
      </motion.div>
    </div>
  );
}

export default function GrowthOrbit() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ringStroke = isDark ? '#DDB56C' : '#9D7130';

  return (
    <section
      id="growth-ecosystem"
      aria-label="Digital growth ecosystem"
      className="relative overflow-hidden border-b border-black/15 bg-paper py-12 dark:border-ivory/10 dark:bg-ink-soft lg:py-16"
    >
      <div className="section-pad relative">
        <SectionHeading
          eyebrow="What We Offer"
          title="Growth Services"
          description="SEO, ads, AI tools, analytics and social platforms working together like one connected system."
          className="mb-8 sm:mb-10"
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_420px]">
          {/* Left side: 6 crisp chamfered pillar cards */}
          <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={pillar.id} delay={(i % 2) * 0.05} className="h-full">
                  <div className="chamfer-sm flex h-full items-start gap-3.5 border border-black/15 bg-white p-4 text-black transition-colors duration-300 hover:border-gold-600 dark:border-ivory/15 dark:bg-ink-raised dark:text-ivory sm:p-5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center bg-olive text-gold-400"
                      style={{ outline: '1px dashed rgba(246, 240, 230, 0.5)', outlineOffset: '-3px' }}
                    >
                      <Icon size={17} strokeWidth={1.8} />
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-mono text-[10px] uppercase tracking-widest2 text-gold-600 dark:text-gold-400">
                        {pillar.label}
                      </span>
                      <h3 className="font-display text-base font-medium leading-snug text-charcoal dark:text-ivory sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Right side: Solar-system orbit of real Digital Marketing & AI tool logos */}
          <div className="order-1 flex items-center justify-center py-4 lg:order-2 lg:py-0">
            <div className="relative aspect-square w-full max-w-[310px] select-none sm:max-w-[360px] lg:max-w-[380px] xl:max-w-[410px]">
              {/* Soft atmospheric glow behind the solar system */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(221,181,108,0.22)_0%,rgba(157,113,48,0.08)_46%,transparent_72%)]"
              />

              {/* Crisp orbital guide rings */}
              <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                {/* Outer orbit track (r=184 => 46%) */}
                <circle
                  cx="200"
                  cy="200"
                  r="184"
                  fill="none"
                  stroke={ringStroke}
                  strokeOpacity="0.34"
                  strokeWidth="1.2"
                  strokeDasharray="5 7"
                />
                {/* Inner orbit track (r=118 => 29.5%) */}
                <circle
                  cx="200"
                  cy="200"
                  r="118"
                  fill="none"
                  stroke={ringStroke}
                  strokeOpacity="0.45"
                  strokeWidth="1.35"
                />
              </svg>

              {/* Outer orbit layer: counter-clockwise 34s loop (ChatGPT, Gemini, Claude, Cloud, GA4, LinkedIn) */}
              <motion.div
                className="absolute inset-0 origin-center will-change-transform"
                animate={{ rotate: -360 }}
                transition={{ duration: 34, ease: 'linear', repeat: Infinity }}
              >
                {OUTER_PLANETS.map((planet) => (
                  <PlanetBadge
                    key={planet.name}
                    name={planet.name}
                    Component={planet.Component}
                    angle={planet.angle}
                    radiusPct={46}
                    duration={34}
                    reverse
                  />
                ))}
              </motion.div>

              {/* Inner orbit layer: clockwise 22s loop (Google, Meta, Instagram, YouTube) */}
              <motion.div
                className="absolute inset-0 origin-center will-change-transform"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
              >
                {INNER_PLANETS.map((planet) => (
                  <PlanetBadge
                    key={planet.name}
                    name={planet.name}
                    Component={planet.Component}
                    angle={planet.angle}
                    radiusPct={29.5}
                    duration={22}
                    reverse={false}
                  />
                ))}
              </motion.div>

              {/* Central Sun: Novarav core hub */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold-500/60 bg-paper text-center shadow-[0_0_0_6px_rgba(221,181,108,0.12),0_12px_30px_-10px_rgba(0,0,0,0.45)] dark:bg-black">
                <span className="font-display text-lg font-medium leading-none tracking-tight text-black dark:text-white sm:text-xl">
                  {brand.name}
                </span>
                <span className="mt-1 font-sans text-[8px] font-bold uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400 sm:text-[8.5px]">
                  Growth Hub
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
