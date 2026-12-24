import { useState } from 'react';
import { motion } from 'framer-motion';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import { differentiators } from '../../data/content';

export default function WhyUs() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="minimal-band-bg border-b border-charcoal/15 bg-paper-soft/85 text-charcoal dark:border-ivory/10 dark:bg-ink-soft/85 dark:text-ivory">
      <div className="section-pad py-10">
        <SectionHeading
          eyebrow="Why Novarav"
          title="Why Choose Us"
          description="We focus on what works so you never waste time or money."
          className="mb-8 sm:mb-10"
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
          {differentiators.map((d, i) => {
            const isActive = i === activeIdx;
            return (
              <RevealOnScroll key={d.title} delay={i * 0.06}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIdx(i)}
                  onFocus={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                  className={`relative flex w-full gap-5 rounded-xl border p-5 text-left transition-colors duration-300 ${
                    isActive
                      ? 'border-charcoal/25 bg-paper-raised dark:border-gold-500/35 dark:bg-ink-raised'
                      : 'border-charcoal/15 bg-paper-raised/70 hover:bg-paper-raised dark:border-ivory/12 dark:bg-ink-raised/70 dark:hover:bg-ink-raised'
                  }`}
                >
                  {/* Shared sliding gold indicator line across active card */}
                  {isActive && (
                    <motion.span
                      layoutId="why-active-bar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 top-0 h-[2px] rounded-t-xl bg-gold-gradient"
                    />
                  )}
                  <span
                    className={`font-mono text-sm font-semibold transition-colors duration-300 ${
                      isActive
                        ? 'text-gold-700 dark:text-gold-300'
                        : 'text-gold-600/80 dark:text-gold-500/60'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-display text-lg font-medium text-charcoal dark:text-ivory">
                      {d.title}
                    </h4>
                    <p className="max-w-md text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                      {d.desc}
                    </p>
                  </div>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
