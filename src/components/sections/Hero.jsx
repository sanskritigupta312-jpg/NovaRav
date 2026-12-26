import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import HeroMark from './HeroMark';
import MagneticButton from '../ui/MagneticButton';
import { heroContent } from '../../data/content';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const TRUST_PILLARS = [
  { icon: TrendingUp, label: 'Growth-first', sub: 'Strategy before spend' },
  { icon: Sparkles, label: 'Senior craft', sub: 'Direct specialist team' },
  { icon: ShieldCheck, label: 'Proven results', sub: 'Tracked & verified' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-black/10 bg-paper/78 dark:border-ivory/10 dark:bg-[#050504]/78 lg:pt-[64px]">
      {/* Clean soft ambient glow instead of heavy stacked images/noise */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-gold-500/[0.08] blur-[120px] dark:bg-gold-400/[0.09]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[320px] w-[320px] rounded-full bg-gold-500/[0.06] blur-[110px] dark:bg-gold-400/[0.06]"
      />

      {/* Mobile subtle softened background so phone hero stays clean & readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] overflow-hidden min-[769px]:hidden"
      >
        <img
          src="/hero-mobile-light.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-bottom opacity-40 dark:hidden"
        />
        <img
          src="/hero-mobile-dark.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="hidden h-full w-full object-cover object-bottom opacity-45 dark:block"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/75 via-paper/45 to-paper dark:from-[#050504]/75 dark:via-[#050504]/45 dark:to-[#050504]" />
      </div>

      <div className="section-pad relative grid grid-cols-1 items-center gap-0 pb-6 lg:min-h-[calc(100svh-64px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex min-h-[100svh] flex-col justify-between pt-[88px] pb-6 sm:pt-24 sm:pb-8 lg:block lg:min-h-0 lg:pt-0 lg:pb-0"
        >
          {/* Main calm, focused hero message */}
          <div className="flex flex-1 flex-col justify-end gap-4 pb-4 pt-8 lg:block lg:pb-0 lg:pt-0">
            {/* Eyebrow */}
            <motion.span variants={item} className="eyebrow flex items-center gap-3 sm:mb-4">
              <span className="h-px w-8 bg-gold-500" />
              {heroContent.eyebrow}
            </motion.span>

            {/* Primary H1 */}
            <h1 className="font-display font-normal text-[clamp(2.85rem,10.8vw,4.9rem)] leading-[1.04] tracking-[0.002em] text-black dark:text-white sm:text-[clamp(3.2rem,4.8vw,4.7rem)]">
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

            {/* Concise lead description */}
            <motion.p
              variants={item}
              className="max-w-[46ch] font-sans text-[15px] leading-[1.65] text-charcoal-muted dark:text-[#f6f0e6cc] sm:mt-5 sm:text-[16.5px]"
            >
              {heroContent.sub}
            </motion.p>

            {/* Clean side-by-side CTAs */}
            <motion.div
              variants={item}
              className="grid w-full grid-cols-2 gap-2.5 pt-2 sm:mt-7 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-4 sm:pt-0"
            >
              <MagneticButton className="w-full sm:w-auto" strength={10}>
                <Link
                  to={heroContent.ctaPrimary.to}
                  className="mv-tag-btn group flex h-[48px] w-full items-center justify-center gap-1.5 whitespace-nowrap px-4 text-[12.5px] font-bold tracking-[0.01em] text-black transition-transform duration-300 active:scale-[0.99] sm:h-[52px] sm:w-auto sm:gap-2.5 sm:px-7 sm:text-[14px]"
                >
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
                className="btn-outline group h-[48px] w-full gap-1.5 whitespace-nowrap bg-paper/75 px-3 text-[12.5px] backdrop-blur-[2px] dark:bg-black/45 sm:h-[52px] sm:w-auto sm:gap-2.5 sm:px-7 sm:text-[14px]"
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

          {/* 3-pillar trust strip */}
          <motion.div
            variants={item}
            className="mt-5 grid grid-cols-3 items-center gap-1.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-8"
          >
            {TRUST_PILLARS.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-1.5 sm:gap-3">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center bg-olive text-white sm:h-9 sm:w-9"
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

        {/* Right visual card on desktop only — single calm focal element */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="hidden flex-col items-end lg:flex lg:pr-10"
        >
          <HeroMark />
        </motion.div>
      </div>
    </section>
  );
}
