import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import { services as allServices } from '../../data/content';
import { serviceIcons } from '../../data/serviceIcons';

const SERVICE_ROUTES = {
  'web-design': '/services/website-design',
  seo: '/services/seo-services',
  'performance-marketing': '/services/digital-marketing',
};

const POPULAR_IDS = new Set(['seo', 'performance-marketing', 'web-design']);

export default function ServicesGrid({ limit, showHeading = true, showCta = true }) {
  const list = limit ? allServices.slice(0, limit) : allServices;

  return (
    <section className="border-b border-black/15 bg-black/78 text-ivory dark:border-ivory/10 dark:bg-black/68">
      <div className="section-pad py-12 lg:py-16">
        {showHeading && (
          <SectionHeading
            eyebrow="What we do"
            title="Our Services"
            description="Websites, SEO, ads and social media — all handled by one accountable team."
            invert
            className="mb-8 sm:mb-10"
            action={
              showCta && (
                <Link
                  to="/services"
                  className="stitch-box-dark inline-flex h-[44px] shrink-0 items-center gap-2.5 px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-gold-400/10 hover:text-gold-400"
                >
                  All services
                  <ArrowRight size={14} className="text-gold-400" />
                </Link>
              )
            }
          />
        )}

        {/* Sharp chamfered cream cards on obsidian black band (3x2 balanced grid, zero orphan cards) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {list.map((service, i) => {
            const Icon = serviceIcons[service.icon] || serviceIcons.Sparkles;
            const isPopular = POPULAR_IDS.has(service.id);
            return (
              <RevealOnScroll key={service.id} delay={(i % 3) * 0.06} className="h-full">
                <Link
                  to={SERVICE_ROUTES[service.id] || '/services'}
                  className="chamfer-card group relative flex h-full flex-col gap-4 bg-[#F6F0E6] p-6 text-black transition-transform duration-300 hover:-translate-y-1 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-10 w-10 items-center justify-center bg-olive text-gold-400 transition-transform duration-300 group-hover:scale-105"
                      style={{ outline: '1px dashed rgba(246, 240, 230, 0.5)', outlineOffset: '-3px' }}
                    >
                      <Icon size={18} strokeWidth={1.65} />
                    </span>
                    {isPopular ? (
                      <span className="sewn-badge">Popular</span>
                    ) : (
                      <span className="font-sans text-[11px] font-bold tracking-[0.16em] text-gold-600">
                        {service.number}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-2">
                    <h4 className="font-display text-[21px] leading-[1.2] text-black">
                      {service.title}
                    </h4>
                    <p className="text-[13.5px] leading-relaxed text-[#14110db8]">
                      {service.short}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/15 pt-3.5">
                    <span className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-[#7D5822]">
                      Explore service
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center border border-black/25 bg-transparent text-black transition-colors duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
