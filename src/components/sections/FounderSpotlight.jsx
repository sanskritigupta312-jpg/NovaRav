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
  return (
    <section className="section-pad py-24 sm:py-32">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <RevealOnScroll direction="right">
          <div className="relative mx-auto w-full max-w-sm">
            {/* Subtle outer offset frame echoing the studio's editorial aesthetic */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] border border-gold-500/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[1.75rem] border border-charcoal/10 bg-paper-raised/60 dark:border-ivory/10 dark:bg-ink-raised/60"
              style={{ transform: 'rotate(-2.5deg) translateY(6px)' }}
            />

            <div className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-paper-raised/95 p-8 shadow-card backdrop-blur-sm dark:border-ivory/10 dark:bg-ink-soft/90 sm:p-9">
              {/* Soft ambient gold sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,162,39,0.14),transparent_58%)]"
              />

              <div className="relative flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 font-display text-lg tracking-wide text-gold-600 dark:text-gold-300">
                  {founderInitials}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted">
                  {brand.address}
                </span>
              </div>

              <div className="relative flex flex-col gap-5 py-2">
                <span className="h-px w-10 bg-gold-500" />
                <blockquote className="font-display text-2xl font-medium leading-snug text-balance text-charcoal dark:text-ivory sm:text-[1.9rem]">
                  “Attention is <span className="italic text-gold-500">earned,</span> not bought.”
                </blockquote>
                <p className="text-sm leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                  Every brief reviewed personally. Built to be measured by what moved the number, not how busy it looked.
                </p>
              </div>

              <dl className="relative flex flex-col divide-y divide-charcoal/10 border-t border-charcoal/10 pt-2 dark:divide-ivory/10 dark:border-ivory/10">
                {cardDetails.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted">
                      {item.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-charcoal dark:text-ivory">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="relative border-t border-charcoal/10 pt-5 dark:border-ivory/10">
                <p className="font-display text-xl text-charcoal dark:text-ivory">{founderBio.name}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest2 text-gold-600 dark:text-gold-400">
                  {founderBio.role}
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col gap-6">
          <span className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gold-500" />
            Meet the founder
          </span>
          <RevealOnScroll delay={0.05}>
            <h2 className="text-display-md font-display font-medium text-balance text-charcoal dark:text-ivory">
              Built by someone who’s shipped the work himself.
            </h2>
          </RevealOnScroll>

          {founderBio.paragraphs.map((p, i) => (
            <RevealOnScroll key={i} delay={0.1 + i * 0.05}>
              <p className="max-w-xl text-base leading-relaxed text-charcoal-muted dark:text-ivory-muted">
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
