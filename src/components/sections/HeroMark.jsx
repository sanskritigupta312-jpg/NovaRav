import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { process } from '../../data/content';

// Dark chamfered Blueprint / Measurement Sheet card echoing Maviinci's signature sheet card:
// dotted horizontal leader lines + bottom KPI callouts.
const SHEET_KPIS = [
  { value: '5', label: 'Core Stages' },
  { value: '24h', label: 'Response Time' },
  { value: '100%', label: 'Tracked Work' },
];

export default function HeroMark() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="chamfer-card relative w-full max-w-sm border border-gold-400/35 bg-black p-6 text-ivory shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)] dark:bg-ink-soft sm:p-7"
    >
      {/* Subtle inner stitched frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 border border-dashed border-gold-400/20"
      />

      <div className="relative flex items-center justify-between border-b border-ivory/12 pb-3.5">
        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400">
          Growth Blueprint
        </span>
        <span className="sewn-badge">5 Stages</span>
      </div>

      {/* Dotted leader rows */}
      <ul className="relative mt-4 flex flex-col gap-3">
        {process.map((step, i) => (
          <motion.li
            key={step.number}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -6 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.45 + i * 0.07 }}
            className="flex items-baseline gap-2.5 text-[14px]"
          >
            <span className="font-sans text-[10.5px] font-bold text-gold-400">
              {step.number}
            </span>
            <span className="font-display text-[17px] text-white">{step.title}</span>
            <span
              aria-hidden="true"
              className="mx-1 flex-1 border-b border-dotted border-ivory/25"
            />
            <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-ivory-muted">
              {i === 0 ? 'Audit' : i === 4 ? 'Scale' : 'Active'}
            </span>
          </motion.li>
        ))}
      </ul>

      {/* 3-KPI callout footer inside sheet */}
      <div className="relative mt-5 grid grid-cols-3 gap-2 border-t border-ivory/12 pt-4">
        {SHEET_KPIS.map((kpi) => (
          <div key={kpi.label} className="text-center">
            <span className="block font-display text-[22px] leading-none text-gold-400">
              {kpi.value}
            </span>
            <span className="mt-1 block font-sans text-[9.5px] uppercase tracking-[0.14em] text-ivory-muted">
              {kpi.label}
            </span>
          </div>
        ))}
      </div>

      <Link
        to="/results"
        className="group relative mt-5 flex items-center justify-between border-t border-gold-400/20 pt-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400 transition-colors hover:text-white"
      >
        <span>See client results</span>
        <ArrowRight
          size={14}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </motion.div>
  );
}
