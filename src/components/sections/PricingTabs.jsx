import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PricingCard from '../ui/PricingCard';
import { pricingCategories, pricingFootnote } from '../../data/pricing';

export default function PricingTabs() {
  const [activeId, setActiveId] = useState(pricingCategories[0]?.id);
  const activeCat = pricingCategories.find((c) => c.id === activeId) || pricingCategories[0];

  return (
    <section className="section-pad py-10">
      {/* Interactive category tabs — avoids stacking 4 tall pricing grids vertically */}
      <div className="mb-7 flex justify-center">
        <div
          role="tablist"
          aria-label="Pricing categories"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-charcoal/10 bg-paper-soft/70 p-1.5 dark:border-ivory/10 dark:bg-ink-soft/70"
        >
          {pricingCategories.map((cat) => {
            const isActive = cat.id === activeCat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all duration-300 sm:px-5 ${
                  isActive
                    ? 'bg-gold-gradient text-ink shadow-gold font-bold'
                    : 'text-charcoal-muted hover:text-charcoal dark:text-ivory-muted dark:hover:text-ivory'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCat.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 text-center">
            <h3 className="mb-1.5 font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-charcoal dark:text-ivory sm:text-[1.75rem]">
              {activeCat.label}
            </h3>
            <p className="mx-auto max-w-2xl text-sm text-charcoal-muted dark:text-ivory-muted sm:text-base">
              {activeCat.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activeCat.plans.map((plan, i) => (
              <PricingCard key={plan.name} plan={plan} delay={i * 0.05} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-widest2 text-charcoal-muted/70 dark:text-ivory-muted/60">
        {pricingFootnote}
      </p>
    </section>
  );
}
