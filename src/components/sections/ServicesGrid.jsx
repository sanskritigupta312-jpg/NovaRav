import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import { services as allServices } from '../../data/content';
import { serviceIcons } from '../../data/serviceIcons';

const SERVICE_ROUTES = {
  'web-design': '/services/website-design',
  seo: '/services/seo-services',
  'performance-marketing': '/services/digital-marketing',
};

function handleSpotlightMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function ServicesGrid({ limit, showHeading = true, showCta = true }) {
  const list = limit ? allServices.slice(0, limit) : allServices;

  return (
    <section className="border-b border-charcoal/15 bg-paper-soft/35 dark:border-ivory/10 dark:bg-ink-soft/25">
      <div className="section-pad py-10">
      {showHeading && (
        <SectionHeading
          eyebrow="What we do"
          title="Our Services"
          description="Websites, SEO, ads and social media — all handled by one team."
          className="mb-8 sm:mb-10"
          action={
            showCta && (
              <Link to="/services" className="btn-outline shrink-0">
                All services
                <ArrowUpRight size={15} />
              </Link>
            )
          }
        />
      )}

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-charcoal/10 dark:border-ivory/10 bg-charcoal/10 dark:bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((service, i) => {
          const Icon = serviceIcons[service.icon] || serviceIcons.Sparkles;
          return (
            <RevealOnScroll key={service.id} delay={(i % 3) * 0.08} className="h-full">
              <Link
                to={SERVICE_ROUTES[service.id] || '/services'}
                onMouseMove={handleSpotlightMove}
                style={{ '--mx': '50%', '--my': '50%' }}
                className="group relative flex h-full flex-col gap-4 overflow-hidden bg-paper-raised dark:bg-ink-soft p-6 transition-colors duration-500 hover:bg-paper-soft dark:hover:bg-ink-raised sm:p-7"
              >
                {/* Mouse-following liquid gold spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(280px circle at var(--mx) var(--my), rgba(201,162,39,0.16), transparent 65%)',
                  }}
                />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/15 dark:border-ivory/15 text-gold-500 transition-all duration-300 group-hover:scale-105 group-hover:border-gold-500 group-hover:bg-gold-500/10">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-xs text-charcoal-muted dark:text-ivory-muted">
                    {service.number}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col gap-2">
                  <h4 className="font-display text-lg font-medium text-charcoal dark:text-ivory">
                    {service.title}
                  </h4>
                  <p className="text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                    {service.short}
                  </p>
                </div>

                <span className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-charcoal/50 dark:text-ivory/50 transition-colors duration-300 group-hover:text-gold-500">
                  Learn more
                  <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </Link>
            </RevealOnScroll>
          );
        })}
      </div>
      </div>
    </section>
  );
}
