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
    desc: 'We run Google and Bing ads to bring ready-to-buy customers to your business.',
    icon: MousePointerClick,
  },
  {
    id: 'performance',
    label: 'Paid Media',
    title: 'Performance Marketing',
    desc: 'Smart paid ads on Meta, Google and LinkedIn focused on getting real sales.',
    icon: Target,
  },
  {
    id: 'brand',
    label: 'Branding',
    title: 'Brand Strategy',
    desc: 'Clear logo, voice and look that help people know and trust your brand.',
    icon: Compass,
  },
  {
    id: 'social',
    label: 'Marketing',
    title: 'Social & Content Marketing',
    desc: 'Posts, reels and creative campaigns that keep your audience engaged every week.',
    icon: Megaphone,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    title: 'Analytics & Conversion',
    desc: 'Simple reports and testing so you know what works and where to spend.',
    icon: BarChart3,
  },
];

export default function GrowthOrbit() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ringStroke = isDark ? '#DDB56C' : '#9D7130';
  const ringAccent = isDark ? '#E8C98A' : '#7D5822';
  const uid = useId().replace(/:/g, '');
  const textRingId = `orbit-text-path-${uid}`;
  const arcGradId = `orbit-arc-grad-${uid}`;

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
          description="SEO, ads, branding, content and data working together for better results."
          className="mb-8 sm:mb-10"
        />

        {/* Responsive layout: equal gap across card col 1, card col 2, and standalone rotating circle on the right */}
        <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:gap-5">
          {/* Left content: SEO, SEM, Paid Media, Branding, Marketing, Analytics */}
          <div className="order-2 grid grid-cols-1 gap-5 sm:col-span-2 sm:grid-cols-2 lg:order-1 lg:col-span-2">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={pillar.id} delay={0.04 * idx}>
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

          {/* Right side: simple standalone continuously rotating circle with solid backing for strong visibility */}
          <div className="order-1 flex items-center justify-center sm:col-span-2 lg:order-2 lg:col-span-1">
            <div className="relative aspect-square w-full max-w-[290px] select-none rounded-full border border-gold-500/30 bg-paper-raised/95 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55),0_0_50px_-14px_rgba(201,162,39,0.28)] backdrop-blur-md dark:bg-ink-soft/95 sm:max-w-[340px] lg:w-[320px] lg:max-w-none xl:w-[380px]">
              {/* Soft radial gold backdrop inside the circle disc */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full bg-[radial-gradient(circle_at_center,rgba(201,162,39,0.22)_0%,rgba(201,162,39,0.06)_48%,transparent_72%)]"
              />

              {/* Rotating gold arc ring (continuous 360° GPU rotation via Framer Motion) */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-center will-change-transform"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
              >
                <svg viewBox="0 0 360 360" className="h-full w-full">
                  <defs>
                    <linearGradient id={arcGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={isDark ? '#F3DFA0' : '#5A3D02'} stopOpacity="1" />
                      <stop offset="55%" stopColor={isDark ? '#C9A227' : '#3E2800'} stopOpacity="0.9" />
                      <stop offset="100%" stopColor={isDark ? '#8B6F1F' : '#1E1300'} stopOpacity="0.2" />
                    </linearGradient>
                  </defs>

                  {/* Base subtle track */}
                  <circle
                    cx="180"
                    cy="180"
                    r="146"
                    fill="none"
                    stroke={ringStroke}
                    strokeOpacity="0.22"
                    strokeWidth="12"
                  />

                  {/* Primary sweeping gold arc */}
                  <circle
                    cx="180"
                    cy="180"
                    r="146"
                    fill="none"
                    stroke={`url(#${arcGradId})`}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray="340 580"
                  />

                  {/* Secondary opposing arc */}
                  <circle
                    cx="180"
                    cy="180"
                    r="146"
                    fill="none"
                    stroke={ringAccent}
                    strokeOpacity="0.5"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="120 800"
                    strokeDashoffset="-470"
                  />

                  {/* Thin inner guide ring */}
                  <circle
                    cx="180"
                    cy="180"
                    r="100"
                    fill="none"
                    stroke={ringStroke}
                    strokeOpacity="0.34"
                    strokeWidth="1.2"
                    strokeDasharray="4 8"
                  />
                </svg>
              </motion.div>

              {/* Continuously counter-rotating curved labels (360° full loop) */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-center will-change-transform"
                animate={{ rotate: -360 }}
                transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
              >
                <svg viewBox="0 0 360 360" className="h-full w-full">
                  <defs>
                    <path
                      id={textRingId}
                      d="M 180,180 m -116,0 a 116,116 0 1,1 232,0 a 116,116 0 1,1 -232,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    textLength="705"
                    lengthAdjust="spacing"
                    className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-gold-700 dark:text-gold-300"
                  >
                    <textPath href={`#${textRingId}`} startOffset="0%">
                      SEO · SEM · MARKETING · BRANDING · WEB · ANALYTICS ·
                    </textPath>
                  </text>
                </svg>
              </motion.div>

              {/* Clean static center emblem */}
              <div className="absolute left-1/2 top-1/2 flex h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold-500/50 bg-paper dark:bg-ink text-center shadow-[0_0_0_6px_rgba(201,162,39,0.12)]">
                <span className="font-display text-xl font-medium leading-none tracking-tight text-charcoal dark:text-ivory sm:text-2xl">
                  {brand.name}
                </span>
                <span className="mt-1.5 font-mono text-[9px] uppercase tracking-widest2 text-gold-600 dark:text-gold-400">
                  Growth Loop
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
