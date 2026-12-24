import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import MagneticButton from '../ui/MagneticButton';
import { brand } from '../../data/content';

export default function CTASection() {
  return (
    <section className="section-pad py-10">
      <RevealOnScroll>
        <div className="relative overflow-hidden rounded-[2rem] border border-gold-500/20 bg-ink px-6 py-10 text-center sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-500/25 blur-[110px]" />
          <span className="eyebrow relative mb-4 inline-flex items-center gap-3 !text-gold-400">
            <span className="h-px w-8 bg-gold-500" />
            Let's talk
            <span className="h-px w-8 bg-gold-500" />
          </span>
          <h3 className="relative font-display text-2xl sm:text-[1.75rem] font-medium leading-tight tracking-[-0.01em] text-balance text-ivory">
            Let&rsquo;s Work <span className="italic gold-text">Together</span>
          </h3>
          <p className="relative mx-auto mt-2 max-w-lg text-[13px] leading-relaxed text-ivory-muted">
            Tell us your goals. We&rsquo;ll share a simple, honest plan to help you grow.
          </p>
          <div className="relative mt-7 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link to="/contact" className="btn-primary">
                Book a strategy call
                <ArrowUpRight size={16} />
              </Link>
            </MagneticButton>
            <a
              href={`https://wa.me/${brand.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !text-ivory"
            >
              or message us on WhatsApp
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
