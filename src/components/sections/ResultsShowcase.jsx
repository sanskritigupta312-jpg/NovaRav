import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';

const RESULTS = [
  {
    id: 'profile',
    tab: 'GBP Profile',
    src: '/results/gbp-profile.jpg',
    alt: 'Google Business Profile result for Bluepeak managed by Novarav',
  },
  {
    id: 'overview',
    tab: 'Interactions',
    src: '/results/gbp-overview.jpg',
    alt: 'Google Business Profile interactions result showing 284 total interactions',
  },
  {
    id: 'calls',
    tab: 'Calls',
    src: '/results/gbp-calls.jpg',
    alt: 'Google Business Profile calls result showing 73 total calls',
  },
  {
    id: 'views',
    tab: 'Views & Searches',
    src: '/results/gbp-views-searches.jpg',
    alt: 'Google Business Profile views and search terms showing 1,785 views',
  },
];

export default function ResultsShowcase() {
  const [index, setIndex] = useState(0);

  // Auto-advance carousel smoothly every 5 seconds
  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % RESULTS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  const current = RESULTS[index];

  return (
    <section
      id="results"
      aria-label="Client results"
      className="section-pad py-10"
    >
      <SectionHeading
        eyebrow="Results"
        title="Client Results"
        description="Real Google Business Profile work managed by Novarav."
        align="center"
        className="mb-6"
      />

      {/* Simple flat pill tabs */}
      <div
        role="tablist"
        aria-label="Result categories"
        className="mb-6 flex flex-wrap items-center justify-center gap-2.5"
      >
        {RESULTS.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setIndex(i)}
              className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                active
                  ? 'bg-gold-gradient font-semibold text-ink shadow-sm'
                  : 'bg-paper-soft text-charcoal-muted hover:text-charcoal dark:bg-ink-soft dark:text-ivory-muted dark:hover:text-ivory'
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      {/* Full-width borderless auto-carousel — no side arrows */}
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-xl shadow-[0_18px_45px_-20px_rgba(0,0,0,0.45)]">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id}
            src={current.src}
            alt={current.alt}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="block h-auto w-full select-none"
          />
        </AnimatePresence>
      </div>
    </section>
  );
}
