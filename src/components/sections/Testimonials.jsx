import { Star } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import { testimonials } from '../../data/content';

export default function Testimonials() {
  return (
    <section className="border-b border-black/15 bg-black/90 text-ivory dark:border-ivory/10 dark:bg-black/80">
      <div className="section-pad py-5">
        <SectionHeading
          eyebrow="Client Voices"
          title="Client Reviews"
          invert
          align="center"
          className="mb-5"
        />

        <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={i} delay={i * 0.08} className="h-full">
              <figure className="chamfer-card flex h-full flex-col gap-2 bg-[#F6F0E6] p-2.5 text-black">
                {/* 5-star gold row */}
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={12}
                      className="fill-[#9D7130] text-[#9D7130]"
                    />
                  ))}
                </div>
                <blockquote className="flex-1 font-display text-[13.5px] leading-snug text-black">
                  “{t.quote}”
                </blockquote>
                <figcaption className="border-t border-black/15 pt-2">
                  <p className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-black">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#14110db8]">{t.company}</p>
                </figcaption>
              </figure>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
