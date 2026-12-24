import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import { brand, founderBio } from '../../data/content';

const founderInitials = founderBio.name
  .split(' ')
  .filter(Boolean)
  .map((part) => part[0])
  .join('')
  .slice(0, 2)
  .toUpperCase();

const cardDetails = [
  { label: 'Studio', value: brand.name },
  { label: 'Focus', value: 'Strategy & Creative' },
  { label: 'Standard', value: 'Outcomes over activity' },
];

export default function FounderSpotlight() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }

  return (
    <section className="section-pad border-b border-charcoal/15 py-10 dark:border-ivory/10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <RevealOnScroll direction="right">
          <div className="mx-auto w-full max-w-sm p-3">
            <div
              className="relative w-full"
              style={{ perspective: '900px' }}
            >
              {/* Subtle outer offset frame contained cleanly inside section bounds */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] border border-gold-500/25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[1.75rem] border border-charcoal/10 bg-paper-raised/60 dark:border-ivory/10 dark:bg-ink-raised/60"
                style={{ transform: 'rotate(-2.5deg) translateY(6px)' }}
              />

            <motion.div
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-paper-raised/95 p-6 shadow-card backdrop-blur-sm dark:border-ivory/10 dark:bg-ink-soft/90 sm:p-7"
            >
              {/* Soft moving gold sheen following cursor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: tilt.active ? 1 : 0.7,
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(201,162,39,0.2), transparent 58%)`,
                }}
              />

              <div className="relative flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 font-display text-lg tracking-wide text-gold-600 dark:text-gold-300">
                  {founderInitials}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted">
                  {brand.address}
                </span>
              </div>

              <div className="relative flex flex-col gap-4 py-1">
                <span className="h-px w-10 bg-gold-500" />
                <blockquote className="font-display text-xl font-medium leading-snug text-balance text-charcoal dark:text-ivory sm:text-2xl">
                  “Attention is <span className="italic text-gold-500">earned,</span> not bought.”
                </blockquote>
                <p className="text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                  We check every project personally and focus on real results that help your business grow.
                </p>
              </div>

              <dl className="relative flex flex-col divide-y divide-charcoal/10 border-t border-charcoal/10 pt-1 dark:divide-ivory/10 dark:border-ivory/10">
                {cardDetails.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted">
                      {item.label}
                    </dt>
                    <dd className="text-right text-[13px] font-medium text-charcoal dark:text-ivory">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="relative border-t border-charcoal/10 pt-4 dark:border-ivory/10">
                <p className="font-display text-lg text-charcoal dark:text-ivory">{founderBio.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest2 text-gold-600 dark:text-gold-400">
                  {founderBio.role}
                </p>
              </div>
            </motion.div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col gap-4">
          <span className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            Leadership
          </span>
          <RevealOnScroll delay={0.05}>
            <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium leading-tight tracking-[-0.01em] text-balance text-charcoal dark:text-ivory">
              Meet the Founder
            </h3>
          </RevealOnScroll>

          {founderBio.paragraphs.map((p, i) => (
            <RevealOnScroll key={i} delay={0.1 + i * 0.05}>
              <p className="max-w-xl text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                {p}
              </p>
            </RevealOnScroll>
          ))}

          <RevealOnScroll delay={0.2}>
            <a
              href={brand.founderPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-2 w-fit"
            >
              {founderBio.portfolioLabel}
              <ArrowUpRight size={15} />
            </a>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
