import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import HeroMark from './HeroMark';
import MagneticButton from '../ui/MagneticButton';
import { heroContent } from '../../data/content';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const TRUST_PILLARS = [
  { icon: TrendingUp, label: 'Growth-first', sub: 'Strategy before spend' },
  { icon: Sparkles, label: 'Senior craft', sub: 'Direct specialist team' },
  { icon: ShieldCheck, label: 'Proven results', sub: 'Tracked & verified' },
];

const QUICK_SERVICES = [
  { label: 'SEO Services', to: '/services/seo-services' },
  { label: 'Google Ads', to: '/services/digital-marketing' },
  { label: 'Meta Ads', to: '/services/digital-marketing' },
  { label: 'Website Design', to: '/services/website-design' },
  { label: 'GMB Local SEO', to: '/services/seo-services' },
  { label: 'Brand Strategy', to: '/services' },
];

// Precision ruler tick-mark scale directly below the eyebrow
const TICKS = Array.from({ length: 27 }, (_, i) => i);

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-black/15 bg-paper dark:border-ivory/10 dark:bg-[#050504] lg:pt-[64px]">
      {/* Subtle film-grain backdrop texture */}
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.025] dark:opacity-[0.045]" />

      {/* Desktop bespoke luxury sculptural background (light & dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden overflow-hidden min-[769px]:block"
      >
        <img
          src="/hero-desktop-light.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-95 dark:hidden"
        />
        <img
          src="/hero-desktop-dark.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="hidden h-full w-full object-cover object-center opacity-95 dark:block"
        />
        {/* Subtle left readability wash keeping headline razor sharp while letting ribbons shine center-right */}
        <div className="absolute inset-0 bg-gradient-to-r from-paper/50 via-transparent to-transparent dark:from-black/55 dark:via-transparent dark:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-paper/60 dark:to-[#050504]/60" />
      </div>

      {/* Mobile / tablet luxury sculptural background covering the full 100svh hero screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] overflow-hidden min-[769px]:hidden"
      >
        <img
          src="/hero-mobile-light.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-bottom opacity-95 dark:hidden"
        />
        <img
          src="/hero-mobile-dark.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="hidden h-full w-full object-cover object-bottom opacity-95 dark:block"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-transparent to-transparent dark:from-black/45 dark:via-transparent dark:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-paper/55 via-paper/15 to-transparent dark:from-black/70 dark:via-black/25 dark:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-paper dark:to-[#050504]" />
      </div>

      <div className="section-pad relative grid grid-cols-1 items-center gap-0 pb-10 lg:min-h-[calc(100svh-64px)] lg:grid-cols-[1.18fr_0.82fr] lg:gap-8 lg:py-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex min-h-[100svh] flex-col justify-between pt-[84px] pb-6 sm:pt-28 sm:pb-8 lg:block lg:min-h-0 lg:pt-0 lg:pb-0"
        >
          {/* Main hero content — lower-balanced so bottom gap is halved and moved above */}
          <div className="flex flex-1 flex-col justify-end gap-4 pb-2 pt-8 lg:block lg:pb-0 lg:pt-0">
            {/* Eye-catching animated live status pill with orbiting dot */}
            <motion.div variants={item} className="inline-flex w-fit items-center gap-2.5 sm:mb-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 border border-gold-500/40 bg-paper-raised/80 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-black backdrop-blur-sm transition-colors hover:border-gold-500 hover:bg-gold-500/10 dark:border-gold-400/35 dark:bg-black/60 dark:text-ivory"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-600 dark:bg-gold-400" />
                </span>
                <span>Booking New Clients</span>
                <ArrowRight
                  size={12}
                  className="text-gold-600 transition-transform duration-300 group-hover:translate-x-0.5 dark:text-gold-400"
                />
              </Link>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="hidden h-5 w-5 items-center justify-center rounded-full border border-dashed border-gold-600/60 dark:border-gold-400/60 sm:inline-flex"
              >
                <span className="h-1 w-1 rounded-full bg-gold-600 dark:bg-gold-400" />
              </motion.span>
            </motion.div>

            {/* Eyebrow + precision horizontal ruler ticks */}
            <motion.div variants={item} className="flex flex-col gap-2 sm:mb-5 sm:gap-2.5">
            <span className="eyebrow">{heroContent.eyebrow}</span>
            <div aria-hidden="true" className="flex h-3 items-end gap-[5px] sm:gap-[6px]">
              {TICKS.map((t) => {
                const isMajor = t % 5 === 0;
                return (
                  <span
                    key={t}
                    className={`block w-px ${
                      isMajor
                        ? 'h-3 bg-gold-600/90 dark:bg-gold-400/85'
                        : 'h-1.5 bg-gold-600/45 dark:bg-gold-400/40'
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>

          {/* True semantic H1 in Marcellus — 3 balanced lines with inline italic gold punch word */}
          <h1 className="font-display font-normal text-[clamp(2.9rem,11.2vw,5.1rem)] leading-[1.03] tracking-[0.002em] text-black dark:text-white sm:text-[clamp(3.25rem,5.4vw,5.1rem)]">
            <motion.span variants={item} className="block text-balance">
              {heroContent.headlineTop}
            </motion.span>
            <motion.span variants={item} className="block text-balance">
              {heroContent.headlineMid}
            </motion.span>
            <motion.span variants={item} className="block text-balance">
              {heroContent.headlineBottomPrefix}{' '}
              <span className="italic text-gold-600 dark:text-gold-400">
                {heroContent.headlineGold}
              </span>
            </motion.span>
          </h1>

          {/* Clear, high-converting Instrument Sans lead copy */}
          <motion.p
            variants={item}
            className="max-w-[46ch] font-sans text-[15px] leading-[1.6] text-charcoal-muted dark:text-[#f6f0e6d1] sm:mt-6 sm:text-[17.5px] sm:leading-[1.65]"
          >
            {heroContent.sub}
          </motion.p>

          {/* Interactive continuously moving clickable service ticker (pauses on hover) */}
          <motion.div
            variants={item}
            className="mask-fade-x group/marquee relative w-full max-w-xl overflow-hidden sm:mt-5"
          >
            <div className="flex w-max animate-marquee items-center gap-2 group-hover/marquee:[animation-play-state:paused]">
              {[...QUICK_SERVICES, ...QUICK_SERVICES].map((svc, idx) => (
                <Link
                  key={`${svc.label}-${idx}`}
                  to={svc.to}
                  className="inline-flex shrink-0 items-center gap-1.5 border border-gold-600/35 bg-paper-raised/70 px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-black transition-all duration-200 hover:border-gold-600 hover:bg-black hover:text-gold-400 dark:border-gold-400/30 dark:bg-black/65 dark:text-ivory dark:hover:border-gold-400 dark:hover:bg-gold-400 dark:hover:text-black"
                >
                  <span className="h-1 w-1 rounded-full bg-gold-600 dark:bg-gold-400" />
                  <span>{svc.label}</span>
                  <ArrowRight size={11} className="opacity-70" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Signature CTAs: side-by-side on ONE line on both mobile and desktop */}
          <motion.div
            variants={item}
            className="grid w-full grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          >
            <MagneticButton className="w-full sm:w-auto" strength={10}>
              <Link
                to={heroContent.ctaPrimary.to}
                className="mv-tag-btn group flex h-[46px] w-full items-center justify-center gap-1.5 whitespace-nowrap px-3 text-[12.5px] font-bold tracking-[0.01em] text-black transition-transform duration-300 active:scale-[0.99] sm:h-[56px] sm:w-auto sm:gap-3 sm:pl-[62px] sm:pr-8 sm:text-[14.5px]"
              >
                {/* Clean embossed N mark comfortably clear of the left rivet */}
                <svg
                  viewBox="0 0 44 36"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 hidden h-[26px] w-[32px] -translate-y-1/2 text-black/28 sm:block"
                >
                  <path
                    d="M4 32 C4 16, 4.5 9, 8.5 5.5 C11.5 3, 14.5 5.5, 19.5 13 L30.5 29 C33 32.5, 36.5 32.5, 38 29 C39.5 25.5, 40 16, 40 4"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 32 C9 20, 9.5 13.5, 12.2 11 C14.2 9.2, 16 11, 20.5 17.5 L29.5 30.5 C31.5 33.2, 34 33, 35.2 30.5 C36.2 28, 36.5 18, 36.5 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.7"
                  />
                </svg>
                {/* Subtle metallic rivet dots at left/right ends */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-black/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)] sm:block"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-black/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75)] sm:block"
                />
                <span className="relative z-10">{heroContent.ctaPrimary.label}</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2}
                  className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-[17px] sm:w-[17px]"
                />
              </Link>
            </MagneticButton>

            <Link
              to={heroContent.ctaSecondary.to}
              className="btn-outline group h-[46px] w-full gap-1.5 whitespace-nowrap bg-paper/70 px-3 text-[12.5px] backdrop-blur-[3px] dark:bg-black/55 sm:h-[56px] sm:w-auto sm:gap-2.5 sm:px-7 sm:text-[14.5px]"
            >
              <span>{heroContent.ctaSecondary.label}</span>
              <ArrowRight
                size={15}
                strokeWidth={1.8}
                className="shrink-0 text-gold-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-gold-400 sm:h-[17px] sm:w-[17px]"
              />
            </Link>
          </motion.div>
          </div>

          {/* 3-pillar trust strip pinned cleanly at bottom of 100svh with zero unwanted gap */}
          <motion.div
            variants={item}
            className="mt-4 grid grid-cols-3 items-center gap-1.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-7"
          >
            {TRUST_PILLARS.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-1.5 sm:gap-3">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center bg-olive text-gold-400 sm:h-9 sm:w-9"
                  style={{ outline: '1px dashed rgba(246, 240, 230, 0.45)', outlineOffset: '-3px' }}
                >
                  <Icon size={13} strokeWidth={1.7} className="sm:h-[15px] sm:w-[15px]" />
                </span>
                <div className="min-w-0 flex flex-col justify-center">
                  <span className="block text-[10.5px] font-semibold leading-tight text-black dark:text-white sm:text-[13px]">
                    {label}
                  </span>
                  <span className="mt-0.5 hidden text-[11px] leading-tight text-charcoal-muted dark:text-ivory-muted sm:block">
                    {sub}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right visual card + notched proof ticket (cleared from floating bottom-right buttons) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="flex flex-col items-center gap-4 pt-10 lg:items-end lg:pt-0 lg:pr-14"
        >
          <HeroMark />

          <Link
            to="/results"
            className="chamfer-sm group relative hidden w-full max-w-sm border border-gold-500/35 bg-black px-5 py-4 text-ivory transition-colors hover:border-gold-400 dark:bg-ink-soft lg:block"
          >
            <div className="pointer-events-none absolute inset-1.5 border border-dashed border-gold-400/35" />
            <span className="block font-sans text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold-400">
              Verified Client Work
            </span>
            <div className="mt-1 flex items-baseline justify-between gap-3">
              <span className="font-display text-[22px] leading-tight text-white">
                7+ Active Growth Accounts
              </span>
              <ArrowRight
                size={15}
                className="shrink-0 text-gold-400 transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
            <p className="mt-1 text-[11.5px] text-ivory-muted">
              GMB SEO · Meta Ads · Google Ads · Web &amp; GA4
            </p>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
