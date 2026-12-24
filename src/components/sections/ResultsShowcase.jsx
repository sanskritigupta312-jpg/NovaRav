import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Megaphone, MessageCircle, X, ZoomIn } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { brand } from '../../data/content';

const GMB_RESULTS = [
  {
    id: 'profile',
    tab: 'GMB Profile',
    src: '/results/gmb-profile.jpg',
    alt: 'Google My Business SEO profile for Hariom Home Nursing Services managed by Novarav',
  },
  {
    id: 'interactions',
    tab: 'Interactions',
    src: '/results/gmb-interactions.jpg',
    alt: 'Google My Business interactions showing 196 interactions and +29.8% growth',
  },
  {
    id: 'views',
    tab: 'Views & Searches',
    src: '/results/gmb-views.jpg',
    alt: 'Google My Business views and search terms showing 7,533 views and 815 searches',
  },
  {
    id: 'calls-total',
    tab: 'Total Calls',
    src: '/results/gmb-calls-total.jpg',
    alt: 'Google My Business calls report showing 360 total calls from Jun to Nov 2026',
  },
  {
    id: 'calls-oct',
    tab: 'Monthly Calls',
    src: '/results/gmb-calls-oct.jpg',
    alt: 'Google My Business monthly calls showing 105 calls and +18.0% growth',
  },
];

const META_ADS_RESULTS = [
  {
    id: 'meta-results',
    tab: 'Campaign Results',
    src: '/results/meta-results.jpg',
    alt: 'Meta Ads campaign results dashboard for Drakkar Active managed by Novarav',
  },
  {
    id: 'meta-placements',
    tab: 'Ad Placements',
    src: '/results/meta-placements.jpg',
    alt: 'Meta Ads multi-placement previews across Facebook and Instagram',
  },
  {
    id: 'meta-stories',
    tab: 'Stories & Reels',
    src: '/results/meta-stories.jpg',
    alt: 'Meta Ads Stories, Reels, and Feed previews for Drakkar Active',
  },
  {
    id: 'meta-creatives',
    tab: 'Video & Creatives',
    src: '/results/meta-creatives.jpg',
    alt: 'Meta Ads video and collage creative previews managed by Novarav',
  },
];

const GOOGLE_ADS_RESULTS = [
  {
    id: 'gads-overview',
    tab: 'Overview',
    src: '/results/gads-overview.jpg',
    alt: 'Google Ads overview showing 1.71K clicks, 59 phone calls, and 45 lead forms',
  },
  {
    id: 'gads-search-ad',
    tab: 'Search Ad',
    src: '/results/gads-search-ad.jpg',
    alt: 'Google Search Ad preview for VEE Energy with 5,624 impressions and 6.99% CTR',
  },
  {
    id: 'gads-keywords',
    tab: 'Keywords',
    src: '/results/gads-keywords.jpg',
    alt: 'Google Ads top performing keywords showing up to 9.09% CTR',
  },
  {
    id: 'gads-display-ad',
    tab: 'Display Ad',
    src: '/results/gads-display-ad.jpg',
    alt: 'Google Display Ad preview with 12,237 impressions and 9.79% CTR',
  },
];

function ResultCarousel({ title, items, onZoom, isZoomOpen, slideBg = 'bg-[#121316]' }) {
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

      {items.length > 0 ? (
        <>
          {/* Simple flat pill tabs */}
          <div
            role="tablist"
            aria-label={`${title} categories`}
            className="mb-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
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

          {/* Fixed aspect-ratio sliding track so height never collapses or shifts sections below */}
          <div
            className="-mx-4 w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-[820px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <button
              type="button"
              onClick={() => onZoom(current)}
              aria-label={`Zoom ${current.tab} screenshot`}
              className={`group relative block aspect-[16/9] w-full overflow-hidden rounded-lg shadow-[0_18px_45px_-20px_rgba(0,0,0,0.45)] focus:outline-none sm:rounded-xl ${slideBg}`}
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
        </>
      ) : (
        <div className="card mx-auto flex w-full max-w-[820px] flex-col items-center gap-3 border-dashed border-gold-500/40 px-6 py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 text-gold-700 dark:text-gold-400">
            <Megaphone size={20} strokeWidth={1.8} />
          </span>
          <p className="font-display text-lg font-medium text-charcoal dark:text-ivory">
            Meta Ads screenshots coming soon
          </p>
          <p className="max-w-md text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
            Campaign result screenshots will be displayed here shortly. Message us anytime to see recent ad reports.
          </p>
          <a
            href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
              "Hi Novarav — I'd like to see your recent Meta Ads results."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-1 !px-5 !py-2.5 text-xs"
          >
            <MessageCircle size={14} />
            Request on WhatsApp
          </a>
        </div>
      )}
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
      className="section-pad border-b border-charcoal/15 py-10 dark:border-ivory/10"
    >
      <SectionHeading
        eyebrow="Results"
        title="Client Results"
        description="Real marketing results managed by Novarav."
        align="center"
        className="mb-8"
      />

      <div className="flex flex-col gap-10">
        <ResultCarousel
          title="Google My Business SEO"
          items={GMB_RESULTS}
          onZoom={setZoomedItem}
          isZoomOpen={Boolean(zoomedItem)}
          slideBg="bg-white"
        />

        <ResultCarousel
          title="Meta Ads Results"
          items={META_ADS_RESULTS}
          onZoom={setZoomedItem}
          isZoomOpen={Boolean(zoomedItem)}
          slideBg="bg-white"
        />

        <ResultCarousel
          title="Google Ads Results"
          items={GOOGLE_ADS_RESULTS}
          onZoom={setZoomedItem}
          isZoomOpen={Boolean(zoomedItem)}
          slideBg="bg-white"
        />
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
