import { Check, X } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import { brand } from '../../data/content';

export default function PricingCard({ plan, delay = 0 }) {
  const { name, price, popular, features } = plan;

  return (
    <RevealOnScroll delay={delay} className="h-full">
      <div
        className={`card relative flex h-full flex-col gap-2.5 p-2.5 sm:p-3 ${
          popular ? 'border-gold-500/50 shadow-gold' : ''
        }`}
      >
        {popular && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold-gradient px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest2 text-ink shadow-sm">
            Most booked
          </span>
        )}

        <div className="flex flex-col items-center gap-1 border-b border-charcoal/10 pb-4 pt-1 text-center dark:border-ivory/10">
          <h3 className="mb-1 font-display text-xl font-medium text-charcoal dark:text-ivory">{name}</h3>
          <div className="flex items-baseline justify-center gap-2">
            <span className="font-display text-3xl text-charcoal dark:text-ivory sm:text-4xl">{price}</span>
          </div>
        </div>

        <ul className="flex flex-1 flex-col gap-2">
          {features.map((f, idx) => {
            const isExcluded = f.trim().startsWith('✘');
            const label = isExcluded ? f.replace('✘', '').trim() : f;
            return (
              <li
                key={idx}
                className={`flex items-start gap-2.5 border-b border-charcoal/5 pb-2 text-left text-[13px] leading-snug last:border-0 dark:border-ivory/5 ${
                  !isExcluded
                    ? 'text-charcoal dark:text-ivory'
                    : 'text-charcoal-muted/75 dark:text-ivory-muted/65'
                }`}
              >
                {!isExcluded ? (
                  <Check size={15} className="mt-0.5 shrink-0 text-gold-500" strokeWidth={2.4} />
                ) : (
                  <X size={15} className="mt-0.5 shrink-0 opacity-60" strokeWidth={2.2} />
                )}
                <span className="flex-1 font-medium">{label}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto pt-2">
          <a
            href={`tel:${brand.phoneHref}`}
            className={popular ? 'btn-primary w-full justify-center' : 'btn-outline w-full justify-center'}
          >
            Call Now
          </a>
        </div>
      </div>
    </RevealOnScroll>
  );
}
