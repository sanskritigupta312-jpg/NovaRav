import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import MagneticButton from '../ui/MagneticButton';
import { brand } from '../../data/content';

export default function CTASection() {
  return (
    <section className="section-pad bg-paper/60 py-5 dark:bg-black/55">
      <RevealOnScroll>
        <div className="chamfer-card relative overflow-hidden border border-gold-400/35 bg-[#0F0E0D] px-6 py-12 text-center text-ivory sm:px-12 sm:py-16">
          {/* Services-themed background image */}
          <img
            src="/cta-services-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/65 to-black/75"
          />
          {/* Inner stitched gold frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-dashed border-gold-400/30"
          />

          <span className="relative mb-1.5 inline-flex items-center gap-3 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-400">
            <span className="h-px w-8 bg-gold-400" />
            Let&rsquo;s talk
            <span className="h-px w-8 bg-gold-400" />
          </span>
          <h3 className="relative font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.08] text-balance text-white">
            Let&rsquo;s Work <span className="italic text-gold-400">Together</span>
          </h3>
          <p className="relative mx-auto mt-1.5 max-w-lg text-[14.5px] leading-snug text-[#f6f0e6d1]">
            Tell us your goals. We&rsquo;ll share a simple, honest plan to help your business grow.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton strength={10}>
              <Link
                to="/contact"
                className="mv-tag-btn group inline-flex h-[54px] items-center gap-3 px-8 text-[14px] font-bold tracking-[0.02em] text-black sm:pl-[56px] sm:pr-8"
              >
                <svg
                  viewBox="0 0 100 92"
                  fill="currentColor"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 hidden h-[24px] w-auto -translate-y-1/2 text-black/28 sm:block"
                >
                  <path d="M6 6 L6 72 L17 61 L17 29 L72 84 L78 78 Z" />
                  <path d="M21.5 41.5 L21.5 53.5 L54 86 L60 80 Z" />
                  <path d="M27 13 L33 7 L83 57 L83 19 L94 8 L94 80 Z" />
                </svg>
                <span className="relative z-10">Book a strategy call</span>
                <ArrowRight
                  size={16}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </MagneticButton>
            <a
              href={`https://wa.me/${brand.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="stitch-box-dark inline-flex h-[54px] items-center gap-2 px-7 text-[13.5px] font-semibold text-ivory transition-colors hover:bg-gold-400/10 hover:text-gold-400"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
