import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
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
  const [zoomed, setZoomed] = useState(false);

  // Auto-advance carousel smoothly every 5 seconds (paused while fullscreen zoom is open)
  useEffect(() => {
    if (zoomed) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % RESULTS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [zoomed]);

  // Close zoom lightbox on Escape
  useEffect(() => {
    if (!zoomed) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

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
        className="mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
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
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-sm ${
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

      {/* Responsive carousel: wider edge-to-edge on mobile, comfortable compact height on desktop */}
      <div className="-mx-4 sm:mx-auto sm:w-full sm:max-w-[820px]">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label={`Zoom ${current.tab} screenshot`}
          className="group relative block w-full overflow-hidden rounded-lg shadow-[0_18px_45px_-20px_rgba(0,0,0,0.45)] focus:outline-none sm:rounded-xl"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src={current.src}
              alt={current.alt}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -36 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block h-auto w-full select-none"
            />
          </AnimatePresence>

          {/* Subtle mobile-first zoom cue */}
          <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ivory backdrop-blur-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
            <ZoomIn size={12} />
            Tap to view
          </span>
        </button>
      </div>

      {/* Fullscreen zoom lightbox for effortless mobile & desktop reading */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.tab} enlarged view`}
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close enlarged view"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-ink-soft text-ivory hover:border-gold-400 hover:text-gold-300"
            >
              <X size={20} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-6xl overflow-auto rounded-xl"
            >
              <img
                src={current.src}
                alt={current.alt}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="block h-auto min-w-[680px] w-full select-none rounded-xl sm:min-w-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
