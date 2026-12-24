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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const TRUST_PILLARS = [
  { icon: TrendingUp, label: 'Growth-first' },
  { icon: Sparkles, label: 'Senior craft' },
  { icon: ShieldCheck, label: 'Proven results' },
];

// Minimal precision tick-mark scale directly below the eyebrow (editorial agency detail)
const TICKS = Array.from({ length: 27 }, (_, i) => i);

export default function Hero() {
  return (
    <section className="relative overflow-hidden lg:pt-[60px]">
      {/* subtle backdrop texture */}
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.03] dark:opacity-[0.06]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[140px]" />

      {/* Mobile / tablet luxury sculptural background covering the full first screen (matches desktop WebGL skip <= 768px) */}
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
        {/* Soft left/top scrim for razor-sharp typography while keeping the sculptural wave vivid */}
        <div className="absolute inset-0 bg-gradient-to-b from-paper/35 via-transparent to-transparent dark:from-ink/35 dark:via-transparent dark:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-paper/45 via-paper/10 to-transparent dark:from-ink/60 dark:via-ink/20 dark:to-transparent" />
        {/* Smooth bottom fade into page background below the hero screen */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-paper dark:to-ink" />
      </div>

      <div className="section-pad relative grid grid-cols-1 items-center gap-0 pb-8 lg:min-h-[calc(100svh-60px)] lg:grid-cols-[1.28fr_0.72fr] lg:gap-8 lg:py-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex min-h-[100svh] flex-col justify-center pt-16 pb-10 sm:pt-20 lg:block lg:min-h-0 lg:pt-0 lg:pb-0"
        >
          {/* Eyebrow + precision horizontal tick ruler */}
          <motion.div variants={item} className="mb-4 flex flex-col gap-2 sm:mb-5">
            <span className="eyebrow">{heroContent.eyebrow}</span>
            <div
              aria-hidden="true"
              className="flex h-3 items-end gap-[5px] sm:gap-[6px]"
            >
              {TICKS.map((t) => {
                const isMajor = t % 5 === 0;
                return (
                  <span
                    key={t}
                    className={`block w-px rounded-full ${
                      isMajor
                        ? 'h-3 bg-gold-500/80 dark:bg-gold-400/75'
                        : 'h-1.5 bg-gold-500/40 dark:bg-gold-400/35'
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>

          {/* Dramatic serif editorial headline */}
          <h1 className="font-display font-medium leading-[1.03] tracking-[-0.02em] text-charcoal dark:text-ivory text-[clamp(2.7rem,10.5vw,4.85rem)] sm:text-[clamp(3.2rem,5.4vw,4.85rem)]">
            <motion.span variants={item} className="block text-balance">
              {heroContent.headlineTop}
            </motion.span>
            <motion.span variants={item} className="block italic gold-text text-balance">
              {heroContent.headlineGold}
            </motion.span>
            <motion.span variants={item} className="block text-balance">
              {heroContent.headlineBottom}
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="mt-4 max-w-lg text-[14.5px] leading-[1.6] text-charcoal-muted dark:text-ivory-muted sm:mt-5 sm:text-[16px]"
          >
            {heroContent.sub}
          </motion.p>

          {/* Signature CTAs: full-width stacked on mobile, side-by-side on desktop */}
          <motion.div
            variants={item}
            className="mt-6 flex w-full flex-col gap-2.5 sm:mt-7 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5"
          >
            <MagneticButton className="w-full sm:w-auto" strength={12}>
              <Link
                to={heroContent.ctaPrimary.to}
                className="group relative flex h-[50px] w-full items-center justify-center gap-3 overflow-hidden rounded-[4px] bg-gold-gradient px-7 text-[14.5px] font-semibold tracking-wide text-ink shadow-[0_12px_28px_-10px_rgba(201,162,39,0.55)] transition-all duration-300 ease-signature hover:brightness-110 active:scale-[0.99] sm:h-[52px] sm:w-auto sm:px-8"
              >
                {/* Delicate metallic edge sheen + subtle corner dots */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ivory/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-current opacity-35"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-current opacity-35"
                />
                <span className="relative">{heroContent.ctaPrimary.label}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2}
                  className="relative transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </MagneticButton>

            <Link
              to={heroContent.ctaSecondary.to}
              className="group flex h-[50px] w-full items-center justify-center gap-3 rounded-[4px] border border-dashed border-gold-500/65 bg-paper/30 px-7 text-[14.5px] font-medium tracking-wide text-charcoal backdrop-blur-[2px] transition-all duration-300 ease-signature hover:border-solid hover:border-gold-500 hover:bg-gold-500/10 dark:border-gold-400/55 dark:bg-ink/25 dark:text-ivory dark:hover:border-gold-300 dark:hover:bg-gold-500/10 sm:h-[52px] sm:w-auto sm:px-8"
            >
              <span>{heroContent.ctaSecondary.label}</span>
              <ArrowRight
                size={16}
                strokeWidth={1.8}
                className="text-gold-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-gold-400"
              />
            </Link>
          </motion.div>

          {/* 3-pillar trust row with crisp square icon badges */}
          <motion.div
            variants={item}
            className="mt-6 grid grid-cols-3 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-6"
          >
            {TRUST_PILLARS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 sm:gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-gold-500/35 bg-gold-500/10 text-gold-600 dark:border-gold-400/30 dark:bg-gold-500/10 dark:text-gold-400 sm:h-9 sm:w-9">
                  <Icon size={15} strokeWidth={1.75} />
                </span>
                <span className="text-[11px] font-medium leading-tight text-charcoal dark:text-ivory sm:text-[13px]">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right visual card (desktop) — pushed cleanly below the first fold on phones */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="pt-10 lg:pt-0"
        >
          <HeroMark />
        </motion.div>
      </div>
    </section>
  );
}
