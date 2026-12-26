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
    <section className="border-b border-black/15 bg-black/90 text-ivory dark:border-ivory/10 dark:bg-black/80">
      <div className="section-pad py-5">
        {showHeading && (
          <SectionHeading
            eyebrow="What we do"
            title="Our Services"
            description="Websites, SEO, ads and social media — all handled by one accountable team."
            invert
            className="mb-5"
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

        {/* Compact chamfered cream cards on obsidian black band */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service, i) => {
            const Icon = serviceIcons[service.icon] || serviceIcons.Sparkles;
            const isPopular = POPULAR_IDS.has(service.id);
            return (
              <RevealOnScroll key={service.id} delay={(i % 3) * 0.06} className="h-full">
                <Link
                  to={SERVICE_ROUTES[service.id] || '/services'}
                  className="chamfer-card group relative flex h-full flex-col gap-2 bg-[#F6F0E6] p-2.5 text-black transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-7 w-7 items-center justify-center bg-olive text-white transition-transform duration-300 group-hover:scale-105"
                      style={{ outline: '1px dashed rgba(246, 240, 230, 0.5)', outlineOffset: '-2px' }}
                    >
                      <Icon size={13.5} strokeWidth={1.75} />
                    </span>
                    {isPopular ? (
                      <span className="sewn-badge">Popular</span>
                    ) : (
                      <span className="font-sans text-[10px] font-bold tracking-[0.16em] text-gold-600">
                        {service.number}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-0.5">
                    <h4 className="font-display text-[15.5px] font-medium leading-tight text-black">
                      {service.title}
                    </h4>
                    <p className="text-[12px] leading-snug text-[#14110db8]">
                      {service.short}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/15 pt-2">
                    <span className="font-sans text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#7D5822]">
                      Explore service
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center border border-black/25 bg-transparent text-black transition-colors duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                      <ArrowRight
                        size={12}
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
