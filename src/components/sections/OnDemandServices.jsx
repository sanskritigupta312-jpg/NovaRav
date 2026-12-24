import { ArrowUpRight } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import { onDemandServices } from '../../data/pricing';
import { brand } from '../../data/content';
import { serviceIcons } from '../../data/serviceIcons';

export default function OnDemandServices() {
  return (
    <section className="section-pad border-b border-charcoal/15 py-10 dark:border-ivory/10">
      <SectionHeading
        eyebrow="Custom work"
        title="Custom Services"
        description="Tell us what you need and we'll share a clear price within a day."
        className="mb-8 sm:mb-10"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {onDemandServices.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          return (
            <RevealOnScroll key={s.id} delay={i * 0.08} className="h-full">
              <div className="card flex h-full flex-col gap-4 p-5 sm:p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/15 text-gold-500 dark:border-ivory/15">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="font-display text-lg text-charcoal dark:text-ivory">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                    {s.desc}
                  </p>
                </div>
                <a
                  href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
                    `Hi Novarav — I'd like a quote for ${s.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-charcoal/60 transition-colors duration-300 hover:text-gold-500 dark:text-ivory/60"
                >
                  Get a quote
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
