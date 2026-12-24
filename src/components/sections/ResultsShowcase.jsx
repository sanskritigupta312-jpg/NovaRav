import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const RESULTS = [
  {
    id: 'profile',
    tab: 'GBP Profile',
    label: 'Google Business Profile',
    client: 'Bluepeak Bird & Pigeon Netting Services · Gurugram',
    metric: '5.0 ★ Rating · 8 Reviews',
    note: 'Verified profile setup with 284 total customer interactions (Jun–Nov 2026).',
    src: '/results/gbp-profile.jpg',
    alt: 'Verified Google Business Profile result for Bluepeak managed by Novarav',
  },
  {
    id: 'overview',
    tab: 'Interactions',
    label: 'Profile Interactions Overview',
    client: 'Bluepeak Bird & Pigeon Netting Services · Jun–Nov 2026',
    metric: '284 Total · Peak 97 (Sep)',
    note: 'Unedited Google Business Profile interaction report showing real monthly performance.',
    src: '/results/gbp-overview.jpg',
    alt: 'Google Business Profile interactions overview chart showing 284 total interactions',
  },
  {
    id: 'calls',
    tab: 'Calls',
    label: 'Direct Customer Calls',
    client: 'Bluepeak Bird & Pigeon Netting Services · Jun–Nov 2026',
    metric: '73 Total · Peak 33 (Oct)',
    note: 'Real direct call volume generated straight from the Google Business Profile.',
    src: '/results/gbp-calls.jpg',
    alt: 'Google Business Profile direct calls report showing 73 total calls',
  },
  {
    id: 'views',
    tab: 'Views & Searches',
    label: 'Profile Views & Top Keywords',
    client: 'Bluepeak Bird & Pigeon Netting Services · Discovery Report',
    metric: '1,785 Views · 163 Searches',
    note: '81% mobile discovery across top keywords like "pigeon net" and "pigeon net installation".',
    src: '/results/gbp-views-searches.jpg',
    alt: 'Google Business Profile views and search keywords breakdown showing 1,785 views',
  },
];

const HIGHLIGHTS = [
  { value: '1,785', label: 'Profile Views' },
  { value: '284', label: 'Interactions' },
  { value: '73', label: 'Direct Calls' },
  { value: '5.0 ★', label: 'Google Rating' },
];

export default function ResultsShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % RESULTS.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = RESULTS[index];

  function prevSlide() {
    setIndex((prev) => (prev - 1 + RESULTS.length) % RESULTS.length);
  }

  function nextSlide() {
    setIndex((prev) => (prev + 1) % RESULTS.length);
  }

  return (
    <section
      id="results"
      aria-label="Client results"
      className="border-b border-charcoal/10 bg-paper-soft/30 dark:border-ivory/10 dark:bg-ink-soft/30"
    >
      <div className="section-pad py-10">
        <SectionHeading
          eyebrow="Real Client Results"
          title="Client Results"
          description="Actual Google Business Profile results for Bluepeak — watermarked for protection and shown unedited."
          align="center"
          className="mb-7"
        />

        {/* Category pill tabs inspired by the showcase layout */}
        <div
          role="tablist"
          aria-label="Result categories"
          className="mb-6 flex flex-wrap items-center justify-center gap-2"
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
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 sm:px-5 ${
                  active
                    ? 'border-gold-400 bg-gold-gradient font-bold text-ink shadow-gold'
                    : 'border-charcoal/15 bg-paper-raised text-charcoal-muted hover:border-gold-500/40 hover:text-charcoal dark:border-ivory/15 dark:bg-ink-soft dark:text-ivory-muted dark:hover:text-ivory'
                }`}
              >
                {item.tab}
              </button>
            );
          })}
        </div>

        {/* Slow auto-sliding carousel — image fits cleanly edge-to-edge with zero sidebars */}
        <div
          className="mx-auto w-full max-w-[920px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="card relative overflow-hidden p-3 sm:p-4">
            {/* Browser/report top bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/10 px-1 pb-2.5 dark:border-ivory/10">
              <div className="flex items-center gap-2">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-500/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-charcoal/20 dark:bg-ivory/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-charcoal/20 dark:bg-ivory/20" />
                </span>
                <span className="ml-1 text-xs font-medium text-charcoal dark:text-ivory">
                  {current.label}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-gold-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-gold-700 dark:text-gold-300">
                <ShieldCheck size={12} />
                {current.metric}
              </span>
            </div>

            {/* Watermarked screenshot slide — full-width edge-to-edge fit */}
            <div className="relative overflow-hidden rounded-xl border border-charcoal/10 bg-[#141519] dark:border-ivory/10">
              <div className="relative aspect-[1.8/1] w-full">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.src}
                    alt={current.alt}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full select-none object-cover object-bottom"
                  />
                </AnimatePresence>
              </div>

              {/* Prev / Next controls */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous result"
                className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-ink/80 text-ivory backdrop-blur-sm transition-all duration-200 hover:border-gold-400 hover:text-gold-300 sm:left-3 sm:h-10 sm:w-10"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next result"
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-ink/80 text-ivory backdrop-blur-sm transition-all duration-200 hover:border-gold-400 hover:text-gold-300 sm:right-3 sm:h-10 sm:w-10"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Slide caption + pagination dots */}
            <div className="mt-3 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-0.5 text-left">
                <p className="text-xs font-medium text-charcoal dark:text-ivory">{current.client}</p>
                <p className="text-[12px] text-charcoal-muted dark:text-ivory-muted">{current.note}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2" aria-label="Slide pagination">
                {RESULTS.map((item, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View ${item.label}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active ? 'w-6 bg-gold-500' : 'w-2 bg-charcoal/25 hover:bg-gold-500/60 dark:bg-ivory/25'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Authentic summary stats strip */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HIGHLIGHTS.map((h) => (
              <div
                key={h.label}
                className="card flex flex-col items-center gap-0.5 px-4 py-3 text-center"
              >
                <span className="font-display text-xl font-medium text-charcoal dark:text-ivory sm:text-2xl">
                  {h.value}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted">
                  {h.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
