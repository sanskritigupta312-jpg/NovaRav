import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import CTASection from '../components/sections/CTASection';
import PageTransition from '../components/layout/PageTransition';
import Seo from '../components/Seo';
import { RESULT_CATEGORIES } from '../data/results';

const FILTER_TABS = [
  { id: 'all', label: 'All Results' },
  ...RESULT_CATEGORIES.map((c) => ({ id: c.id, label: c.title })),
];

export default function Results() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [zoomedItem, setZoomedItem] = useState(null);

  useEffect(() => {
    if (!zoomedItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedItem]);

  const visibleCategories =
    activeFilter === 'all'
      ? RESULT_CATEGORIES
      : RESULT_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <PageTransition>
      <Seo
        title="Client Results"
        description="Real Google My Business SEO, Meta Ads, and Google Ads results delivered by Novarav."
        path="/results"
      />
      <PageHero
        eyebrow="Results"
        title="Real Client Results"
        description="All verified campaign screenshots across Google My Business SEO, Meta Ads, and Google Ads — tap any image to zoom in."
      />

      {/* Filter tabs + full responsive gallery of every result */}
      <section className="section-pad border-b border-black/15 bg-paper/68 py-12 dark:border-ivory/10 dark:bg-ink-soft/62">
        <div
          role="tablist"
          aria-label="Filter results by category"
          className="mb-8 flex flex-wrap items-center"
        >
          {FILTER_TABS.map((tab) => {
            const active = tab.id === activeFilter;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`-ml-px -mt-px border px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                  active
                    ? 'z-10 border-black bg-black text-white dark:border-gold-400 dark:bg-gold-400 dark:text-black'
                    : 'border-black/20 bg-white text-black/75 hover:bg-paper-soft hover:text-black dark:border-ivory/20 dark:bg-black dark:text-ivory/80 dark:hover:text-gold-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-10">
          {visibleCategories.map((category) => (
            <div key={category.id} className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-charcoal/10 pb-2.5 dark:border-ivory/10">
                <h3 className="flex items-center gap-2.5 font-display text-xl font-medium text-charcoal dark:text-ivory sm:text-2xl">
                  <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
                  {category.title}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted">
                  {category.client} · {category.items.length} proofs
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setZoomedItem(item)}
                    className="chamfer-sm group flex flex-col overflow-hidden border border-black/15 bg-white text-left transition-transform duration-300 hover:-translate-y-1 focus:outline-none dark:border-ivory/15 dark:bg-black"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-charcoal/10 dark:border-ivory/10 ${category.slideBg}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                        className="h-full w-full select-none object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        <ZoomIn size={12} />
                        Zoom
                      </span>
                    </div>
                    <div className="flex flex-col gap-1 p-4">
                      <span className="font-mono text-[10px] uppercase tracking-widest2 text-gold-700 dark:text-gold-400">
                        {item.tab}
                      </span>
                      <p className="text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />

      {/* Fullscreen zoom lightbox */}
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
              className="flex max-h-[90vh] w-full max-w-6xl flex-col gap-2 overflow-auto rounded-xl"
            >
              <img
                src={zoomedItem.src}
                alt={zoomedItem.alt}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="block h-auto min-w-[680px] w-full select-none rounded-xl bg-white sm:min-w-0"
              />
              {zoomedItem.caption && (
                <p className="text-center text-xs text-ivory-muted">{zoomedItem.caption}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
