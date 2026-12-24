import { useState } from 'react';
import { motion } from 'framer-motion';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import { differentiators } from '../../data/content';

export default function WhyUs() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="bg-ink/95 text-ivory">
      <div className="section-pad py-10">
        <SectionHeading
          eyebrow="Why Novarav"
          title="Why Choose Us"
          description="We focus on what works so you never waste time or money."
          className="mb-8 sm:mb-10"
          invert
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
                  className={`relative flex w-full gap-5 rounded-xl border border-ivory/10 p-5 text-left transition-colors duration-300 ${
                    isActive ? 'bg-ivory/[0.04]' : 'hover:bg-ivory/[0.02]'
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
                    className={`font-mono text-sm transition-colors duration-300 ${
                      isActive ? 'text-gold-300' : 'text-gold-500/60'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-display text-lg font-medium text-ivory">{d.title}</h4>
                    <p className="max-w-md text-[13px] leading-relaxed text-ivory-muted">{d.desc}</p>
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
