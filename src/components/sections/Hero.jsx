import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import HeroMark from './HeroMark';
import MagneticButton from '../ui/MagneticButton';
import { heroContent } from '../../data/content';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-28">
      {/* backdrop texture */}
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.03] dark:opacity-[0.06]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[140px]" />

      {/* Mobile / tablet fallback background (matches desktop WebGL terrain <= 768px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden min-[769px]:hidden"
      >
        <div className="mobile-hero-ambient absolute inset-0" />
        <div className="mobile-hero-grid absolute inset-0" />
        <svg
          viewBox="0 0 800 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[56%] w-full opacity-75 dark:opacity-65"
        >
          <defs>
            <linearGradient id="heroWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B88918" stopOpacity="0.12" />
              <stop offset="30%" stopColor="#C9A227" stopOpacity="0.48" />
              <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#8B6F1F" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="heroWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C9A227" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroWaveMaskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="28%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="88%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
            </linearGradient>
            <mask id="heroWaveFade">
              <rect x="0" y="0" width="800" height="320" fill="url(#heroWaveMaskGrad)" />
            </mask>
          </defs>
          <g mask="url(#heroWaveFade)">
            <path
              d="M0,165 C150,110 290,215 445,148 C595,84 705,175 800,126 L800,320 L0,320 Z"
              fill="url(#heroWaveFill)"
            />
            {[
              'M0,120 C160,72 300,168 465,108 C610,55 710,138 800,96',
              'M0,145 C155,95 295,192 455,130 C602,72 708,158 800,114',
              'M0,170 C150,118 290,218 448,152 C595,90 704,178 800,132',
              'M0,196 C148,142 288,242 442,176 C590,112 702,200 800,152',
              'M0,222 C145,168 286,266 438,200 C586,136 700,222 800,174',
              'M0,248 C142,194 284,288 434,224 C582,162 698,244 800,198',
              'M0,274 C140,222 282,308 430,248 C578,188 696,266 800,222',
              'M0,298 C138,248 280,324 426,272 C574,214 694,288 800,246',
            ].map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="url(#heroWaveStroke)"
                strokeWidth={idx === 2 || idx === 3 ? '1.35' : '0.95'}
                opacity={0.95 - idx * 0.06}
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="section-pad relative grid grid-cols-1 items-center gap-10 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="eyebrow mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            {heroContent.eyebrow}
          </motion.span>

          <h1 className="text-display-xl font-display font-medium text-charcoal dark:text-ivory">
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

          <motion.p
            variants={item}
            className="mt-5 max-w-lg text-base leading-relaxed text-charcoal-muted dark:text-ivory-muted sm:text-lg"
          >
            {heroContent.sub}
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link to={heroContent.ctaPrimary.to} className="btn-primary">
                {heroContent.ctaPrimary.label}
                <ArrowUpRight size={16} />
              </Link>
            </MagneticButton>
            <Link to={heroContent.ctaSecondary.to} className="btn-outline">
              {heroContent.ctaSecondary.label}
            </Link>
          </motion.div>

          <motion.div variants={item} className="mt-8 hidden items-center gap-3 text-charcoal-muted dark:text-ivory-muted sm:flex">
            <ArrowDown size={14} className="animate-bounce text-gold-500" />
            <span className="font-mono text-[11px] uppercase tracking-widest2">Scroll to explore</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <HeroMark />
        </motion.div>
      </div>
    </section>
  );
}
