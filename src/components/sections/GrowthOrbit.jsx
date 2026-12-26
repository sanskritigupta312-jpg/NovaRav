import { useId, useState } from 'react';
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

// Clean inline vector brand marks (zero network requests, infinite Retina sharpness)
function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.8-.07-1.6-.21-2.36H12v4.47h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.73z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.58 1.8l3.44-3.44C17.95 1.18 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}

function MetaMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
      <polygon points="10,8.7 16,12 10,15.3" fill="#FFFFFF" />
    </svg>
  );
}

function ChatGPTMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
      <path
        fill="#D97757"
        d="M12 2.2l1.45 6.4 5.95-2.75-3.6 5.45L22 12l-6.2.7 3.6 5.45-5.95-2.75L12 21.8l-1.45-6.4-5.95 2.75 3.6-5.45L2 12l6.2-.7-3.6-5.45 5.95 2.75L12 2.2Z"
      />
    </svg>
  );
}

function GoogleCloudMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
      <path fill="#4285F4" d="M18.6 17.5H7.2a4.7 4.7 0 0 1-.8-9.33A5.8 5.8 0 0 1 17.7 9.6a3.96 3.96 0 0 1 .9 7.9Z" />
      <path fill="#34A853" d="M7.2 17.5h4.8v-3.1H7.2a1.55 1.55 0 0 1 0-3.1h.6V8.2a4.7 4.7 0 0 0-.6 9.3Z" />
      <path fill="#FBBC05" d="M18.6 17.5h-6.6v-3.1h6.6a1.55 1.55 0 0 0 0-3.1h-.9V9.6a3.96 3.96 0 0 1 .9 7.9Z" />
      <path fill="#EA4335" d="M12 3.8a5.8 5.8 0 0 0-5.6 4.37l2.9.83A2.8 2.8 0 0 1 14.8 9.6h2.9A5.8 5.8 0 0 0 12 3.8Z" />
    </svg>
  );
}

function AnalyticsMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
      <rect x="15.5" y="3.5" width="4.5" height="17" rx="2.2" fill="#E37400" />
      <rect x="9.8" y="9.5" width="4.5" height="11" rx="2.2" fill="#F9AB00" />
      <circle cx="6.2" cy="18.2" r="2.3" fill="#F9AB00" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M8 10.2v7.3H5.6v-7.3H8Zm.15-2.3a1.38 1.38 0 1 1-2.76 0 1.38 1.38 0 0 1 2.76 0ZM18.4 17.5H16v-3.8c0-.9-.32-1.52-1.13-1.52-.62 0-.98.42-1.15.82-.06.14-.07.34-.07.54v3.96h-2.4s.03-6.42 0-7.3h2.4v1.04c.32-.49.89-1.19 2.16-1.19 1.58 0 2.59 1.04 2.59 3.26v4.19Z"
      />
    </svg>
  );
}

const INNER_RING = {
  tiltZ: -16,
  tiltX: 60,
  radiusPct: 35,
  duration: 18,
  reverse: false,
  planets: [
    { name: 'Google', role: 'Search & SEO', angle: 0, glow: '#4285F4', Component: GoogleMark },
    { name: 'Meta', role: 'Paid Ads & Reach', angle: 90, glow: '#0866FF', Component: MetaMark },
    { name: 'Instagram', role: 'Reels & Branding', angle: 180, glow: '#D6249F', Component: InstagramMark },
    { name: 'YouTube', role: 'Video Marketing', angle: 270, glow: '#FF0000', Component: YouTubeMark },
  ],
};

const OUTER_RING = {
  tiltZ: 14,
  tiltX: 62,
  radiusPct: 48,
  duration: 28,
  reverse: true,
  planets: [
    { name: 'ChatGPT', role: 'AI Workflows', angle: 0, glow: '#7D5822', Component: ChatGPTMark },
    { name: 'Gemini', role: 'AI Research', angle: 60, glow: '#9B72CB', Component: GeminiMark },
    { name: 'Claude AI', role: 'AI Strategy', angle: 120, glow: '#D97757', Component: ClaudeMark },
    { name: 'Google Cloud', role: 'Web Scale', angle: 180, glow: '#4285F4', Component: GoogleCloudMark },
    { name: 'Analytics', role: 'Data & Tracking', angle: 240, glow: '#F9AB00', Component: AnalyticsMark },
    { name: 'LinkedIn', role: 'B2B Leads', angle: 300, glow: '#0A66C2', Component: LinkedInMark },
  ],
};

const STARS = [
  { x: 12, y: 18, s: 2.5, d: 0 },
  { x: 86, y: 14, s: 3, d: 0.9 },
  { x: 78, y: 82, s: 2, d: 1.5 },
  { x: 16, y: 78, s: 2.5, d: 0.4 },
  { x: 48, y: 7, s: 2, d: 1.2 },
  { x: 92, y: 52, s: 2.5, d: 0.6 },
  { x: 8, y: 50, s: 2, d: 1.8 },
];

function OrbitRing3D({ ring, isDark, activeName, onHover }) {
  const { tiltZ, tiltX, radiusPct, duration, reverse, planets } = ring;
  const stroke = isDark ? 'rgba(221,181,108,0.42)' : 'rgba(157,113,48,0.48)';
  const cometColor = isDark ? '#F0D9A3' : '#7D5822';

  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        transform: `rotateZ(${tiltZ}deg) rotateX(${tiltX}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Glowing elliptical orbital track + subtle comet trail */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r={radiusPct * 4}
          fill="none"
          stroke={stroke}
          strokeWidth={reverse ? '1.25' : '1.6'}
          strokeDasharray={reverse ? '6 7' : undefined}
        />
      </svg>

      {/* Smooth spinning orbital plane with counter-rotated upright planets */}
      <motion.div
        className="pointer-events-none absolute inset-0 origin-center"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateZ: reverse ? -360 : 360 }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        {/* Bright comet head with trailing tail glow traveling along the ring */}
        <span
          aria-hidden="true"
          className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${50 + radiusPct}%`,
            top: '50%',
            backgroundColor: cometColor,
            boxShadow: isDark
              ? `0 0 14px 4px ${cometColor}, 0 0 28px 6px rgba(221,181,108,0.45)`
              : `0 0 12px 3px ${cometColor}, 0 0 24px 5px rgba(125,88,34,0.35)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75"
          style={{
            left: `${50 - radiusPct}%`,
            top: '50%',
            backgroundColor: cometColor,
            boxShadow: `0 0 10px 2px ${cometColor}`,
          }}
        />

        {planets.map((planet) => {
          const rad = (planet.angle * Math.PI) / 180;
          const left = 50 + radiusPct * Math.cos(rad);
          const top = 50 + radiusPct * Math.sin(rad);
          const isActive = activeName === planet.name;
          const IconComp = planet.Component;

          return (
            <div
              key={planet.name}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
            >
              {/* Step 1: cancel orbital Z spin */}
              <motion.div
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateZ: reverse ? 360 : -360 }}
                transition={{ duration, ease: 'linear', repeat: Infinity }}
              >
                {/* Step 2: cancel plane X/Z tilt -> every logo stays 100% upright & flat! */}
                <div style={{ transform: `rotateX(${-tiltX}deg) rotateZ(${-tiltZ}deg)` }}>
                  <button
                    type="button"
                    aria-label={`${planet.name} — ${planet.role}`}
                    onMouseEnter={() => onHover(planet)}
                    onFocus={() => onHover(planet)}
                    onMouseLeave={() => onHover(null)}
                    onBlur={() => onHover(null)}
                    onClick={() => onHover(isActive ? null : planet)}
                    style={{
                      boxShadow: isActive
                        ? `0 0 0 2px ${planet.glow}, 0 0 26px 4px ${planet.glow}88, 0 10px 24px rgba(0,0,0,0.45)`
                        : isDark
                          ? '0 0 0 1px rgba(221,181,108,0.52), 0 0 14px -4px rgba(221,181,108,0.35), 0 8px 20px rgba(0,0,0,0.58)'
                          : '0 0 0 1.25px rgba(125,88,34,0.55), 0 8px 18px rgba(46,30,0,0.18)',
                    }}
                    className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-black transition-transform duration-200 dark:bg-[#141311] dark:text-white sm:h-12 sm:w-12 ${
                      isActive ? 'scale-125' : 'hover:scale-[1.16]'
                    }`}
                  >
                    <IconComp />
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function GrowthOrbit() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="growth-ecosystem"
      aria-label="Digital growth ecosystem"
      className="relative overflow-hidden border-b border-black/15 bg-paper/70 py-5 dark:border-ivory/10 dark:bg-ink-soft/60"
    >
      <div className="section-pad relative">
        <SectionHeading
          eyebrow="What We Offer"
          title="Growth Services"
          description="Everything your business needs to grow online — all in one place."
          className="mb-2.5"
        />

        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_325px]">
          {/* Left side: 6 compact chamfered pillar cards (10px padding) */}
          <div className="order-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:order-1">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={pillar.id} delay={(i % 2) * 0.05} className="h-full">
                  <div className="chamfer-sm flex h-full items-center gap-2.5 border border-black/15 bg-white p-2.5 text-black transition-colors duration-300 hover:border-gold-600 dark:border-ivory/15 dark:bg-ink-raised dark:text-ivory">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center bg-olive text-white"
                      style={{ outline: '1px dashed rgba(246, 240, 230, 0.5)', outlineOffset: '-2.5px' }}
                    >
                      <Icon size={14} strokeWidth={1.85} />
                    </span>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-mono text-[9px] uppercase tracking-widest2 text-gold-600 dark:text-gold-400">
                        {pillar.label}
                      </span>
                      <h3 className="font-display text-[14.5px] font-medium leading-tight text-charcoal dark:text-ivory">
                        {pillar.title}
                      </h3>
                      <p className="text-[12px] leading-snug text-charcoal-muted dark:text-ivory-muted">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Right side: 3D Tilted Crossing-Ellipse Solar System */}
          <div className="order-1 flex items-center justify-center py-2 lg:order-2 lg:py-0">
            <div
              className="relative aspect-square w-full max-w-[290px] select-none sm:max-w-[320px] lg:max-w-[310px] xl:max-w-[325px]"
              style={{ perspective: '1050px', transformStyle: 'preserve-3d' }}
            >
              {/* Soft breathing layered nebula corona behind the solar system */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background: isDark
                    ? 'radial-gradient(circle at center, rgba(221,181,108,0.34) 0%, rgba(157,113,48,0.16) 32%, rgba(62,74,47,0.1) 52%, transparent 72%)'
                    : 'radial-gradient(circle at center, rgba(125,88,34,0.22) 0%, rgba(157,113,48,0.1) 36%, transparent 70%)',
                }}
              />

              {/* Subtle 3rd faint equatorial halo ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[12%] rounded-full border border-dashed border-gold-600/25 dark:border-gold-400/25"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
                className="pointer-events-none absolute inset-[21%] rounded-full border border-gold-600/20 dark:border-gold-400/20"
              />

              {/* Subtle twinkling stars around the orbits (bronze in light mode, gold in dark mode) */}
              {STARS.map((st, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.8, 1.35, 0.8] }}
                  transition={{ duration: 3 + (idx % 3), repeat: Infinity, delay: st.d }}
                  style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s }}
                  className="pointer-events-none absolute rounded-full bg-gold-600 dark:bg-gold-400"
                />
              ))}

              {/* Central glowing Sun Hub — ONLY exact Navbar geometric NOVARAV wordmark */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border px-3 text-center backdrop-blur-sm"
                style={{
                  transform: 'translate(-50%, -50%) translateZ(0px)',
                  background: isDark
                    ? 'radial-gradient(circle at 35% 30%, #1F1B14 0%, #090806 72%)'
                    : 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #EFE5D1 78%)',
                  borderColor: isDark ? 'rgba(221,181,108,0.68)' : 'rgba(90,61,2,0.58)',
                  boxShadow: isDark
                    ? '0 0 42px rgba(221,181,108,0.34), 0 0 0 8px rgba(221,181,108,0.08), inset 0 1px 0 rgba(255,255,255,0.18)'
                    : '0 0 30px rgba(125,88,34,0.22), 0 0 0 8px rgba(125,88,34,0.08), inset 0 1px 0 rgba(255,255,255,0.85)',
                }}
              >
                {/* Slow rotating inner dashed ring */}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, ease: 'linear', repeat: Infinity }}
                  className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-gold-600/45 dark:border-gold-400/45"
                />

                {hovered ? (
                  <>
                    <span className="font-display text-[15px] font-medium leading-tight text-black dark:text-white sm:text-[17px]">
                      {hovered.name}
                    </span>
                    <span className="mt-1 font-sans text-[8px] font-bold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400 sm:text-[9px]">
                      {hovered.role}
                    </span>
                  </>
                ) : (
                  <svg
                    viewBox="0 0 182 22"
                    fill="none"
                    aria-label={brand.name}
                    className="relative h-auto w-[82%] text-[#000000] dark:text-[#FFFFFF]"
                  >
                    <g
                      stroke="currentColor"
                      strokeWidth="2.85"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    >
                      <path d="M2 19.5V2.5L17.5 19.5V2.5" />
                      <rect x="28" y="2.5" width="18" height="17" rx="6" />
                      <path d="M55.5 2.5L64.5 19.5L73.5 2.5" />
                      <path d="M110 19.5V2.5H119.5C123.5 2.5 125.5 4.6 125.5 7.4C125.5 10.2 123.5 12.2 119.5 12.2H110M119 12.2L126 19.5" />
                      <path d="M135 19.5L144 2.5L153 19.5" />
                      <path d="M161 2.5L170 19.5L179 2.5" />
                    </g>
                    <path
                      d="M81.5 19.5L90.5 2.5L99.5 19.5"
                      stroke={isDark ? '#DDB56C' : '#5A3D02'}
                      strokeWidth="2.85"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                  </svg>
                )}
              </div>

              {/* 3D Tilted Inner Orbit Ring (Google, Meta, Instagram, YouTube) */}
              <OrbitRing3D
                ring={INNER_RING}
                isDark={isDark}
                activeName={hovered?.name}
                onHover={setHovered}
              />

              {/* 3D Counter-Tilted Outer Orbit Ring (ChatGPT, Gemini, Claude, Cloud, GA4, LinkedIn) */}
              <OrbitRing3D
                ring={OUTER_RING}
                isDark={isDark}
                activeName={hovered?.name}
                onHover={setHovered}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
