import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { RESULT_CATEGORIES } from '../../data/results';

function ResultCarousel({ title, items, onZoom, isZoomOpen, slideBg = 'bg-white' }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Slow auto-advance every 7 seconds (paused while hovering or viewing fullscreen zoom)
  useEffect(() => {
    if (paused || isZoomOpen || items.length <= 1) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused, isZoomOpen, items.length]);

  const current = items[index];

  return (
    <div className="flex flex-col items-center">
      {/* Category subheading */}
      <h4 className="mb-4 flex items-center justify-center gap-2.5 text-center font-display text-xl font-medium text-charcoal dark:text-ivory sm:text-2xl">
        <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
        <span>{title}</span>
        <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
      </h4>

      {/* Joined square filter tabs (Maviinci-style collapsed border grid) */}
      <div
        role="tablist"
        aria-label={`${title} categories`}
        className="mb-5 flex flex-wrap items-center justify-center"
      >
        {items.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setIndex(i)}
              className={`-ml-px -mt-px border px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-[13px] ${
                active
                  ? 'z-10 border-black bg-black text-white dark:border-gold-400 dark:bg-gold-400 dark:text-black'
                  : 'border-black/20 bg-white text-black/75 hover:bg-paper-soft hover:text-black dark:border-ivory/20 dark:bg-ink-soft dark:text-ivory/80 dark:hover:text-gold-400'
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      {/* Fixed aspect-ratio sliding track so height never collapses or shifts sections below */}
      <div
        className="-mx-4 w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-[1100px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          type="button"
          onClick={() => onZoom(current)}
          aria-label={`Zoom ${current.tab} screenshot`}
          className={`group relative block aspect-[16/9] w-full overflow-hidden rounded-none border border-black/15 shadow-[0_18px_45px_-22px_rgba(0,0,0,0.5)] focus:outline-none dark:border-ivory/15 ${slideBg}`}
        >
          <motion.div
            className="flex h-full w-full will-change-transform"
            animate={{ x: `-${index * 100}%` }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className={`flex h-full w-full shrink-0 items-center justify-center ${slideBg}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  decoding="async"
                  onContextMenu={(e) => e.preventDefault()}
                  className="block h-full w-full select-none object-contain"
                />
              </div>
            ))}
          </motion.div>

          {/* Subtle mobile-first zoom cue */}
          <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ivory backdrop-blur-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
            <ZoomIn size={12} />
            Tap to view
          </span>
        </button>
      </div>
    </div>
  );
}

export default function ResultsShowcase() {
  const [zoomedItem, setZoomedItem] = useState(null);

  // Close zoom lightbox on Escape
  useEffect(() => {
    if (!zoomedItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedItem]);

  return (
    <section
      id="results"
      aria-label="Client results"
      className="section-pad border-b border-black/15 bg-paper/68 py-12 dark:border-ivory/10 dark:bg-ink-soft/62 lg:py-16"
    >
      <SectionHeading
        eyebrow="Results"
        title="Client Results"
        description="Real marketing results managed by Novarav."
        align="center"
        className="mb-8"
      />

      <div className="flex flex-col gap-10">
        {RESULT_CATEGORIES.filter((c) => c.showOnHome !== false).map((category) => (
          <ResultCarousel
            key={category.id}
            title={category.title}
            items={category.items}
            onZoom={setZoomedItem}
            isZoomOpen={Boolean(zoomedItem)}
            slideBg={category.slideBg}
          />
        ))}
      </div>

      {/* Fullscreen zoom lightbox for effortless mobile & desktop reading */}
      <AnimatePresence>
        {zoomedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomedItem.tab} enlarged view`}
          >
            <button
              type="button"
              onClick={() => setZoomedItem(null)}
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
                src={zoomedItem.src}
                alt={zoomedItem.alt}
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
