import { Quote } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import { testimonials } from '../../data/content';

export default function Testimonials() {
  return (
    <section className="border-y border-charcoal/10 bg-paper-soft/45 dark:border-ivory/10 dark:bg-ink-soft/45">
      <div className="section-pad py-10">
      <SectionHeading
        eyebrow="Reviews"
        title="Client Reviews"
        align="center"
        className="mb-8 sm:mb-10"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <RevealOnScroll key={i} delay={i * 0.1} className="h-full">
            <figure className="card flex h-full flex-col gap-4 p-6">
              <Quote className="text-gold-500/50" size={28} strokeWidth={1.5} />
              <blockquote className="flex-1 text-base leading-relaxed text-charcoal dark:text-ivory">
                “{t.quote}”
              </blockquote>
              <figcaption className="border-t border-charcoal/10 dark:border-ivory/10 pt-4">
                <p className="font-display text-base text-charcoal dark:text-ivory">{t.name}</p>
                <p className="text-xs text-charcoal-muted dark:text-ivory-muted">{t.company}</p>
              </figcaption>
            </figure>
          </RevealOnScroll>
        ))}
      </div>
      </div>
    </section>
  );
}
