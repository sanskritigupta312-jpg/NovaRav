import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const STACK_CARDS = [
  {
    number: '01',
    eyebrow: 'Local Visibility',
    title: 'GMB & Local SEO',
    desc: 'Show up first when nearby customers search on Google Maps and turn local views into steady phone calls.',
    points: ['Complete profile optimization', 'Local keywords, posts & reviews', 'Monthly call & direction tracking'],
    image: '/showcase/stack-gmb-seo.jpg',
    alt: 'Minimalist workspace representing Local SEO and Google Business growth',
    to: '/services/seo-services',
    cta: 'Explore SEO',
  },
  {
    number: '02',
    eyebrow: 'Paid Social',
    title: 'Meta Ads & Creative',
    desc: 'Scroll-stopping Instagram and Facebook ad campaigns designed to bring real inquiries straight to your WhatsApp.',
    points: ['Targeted audience funnels', 'Ad copy & visual creatives', 'Weekly cost-per-lead optimization'],
    image: '/showcase/stack-meta-ads.jpg',
    alt: 'Minimalist creative studio camera representing Meta Ads and content production',
    to: '/services/digital-marketing',
    cta: 'Explore Meta Ads',
  },
  {
    number: '03',
    eyebrow: 'High-Intent Search',
    title: 'Google Ads & SEM',
    desc: 'Capture ready-to-buy customers the moment they search for your services with focused Search and call campaigns.',
    points: ['Buyer-intent keyword targeting', 'High-converting ad extensions', 'Transparent ROI & call reporting'],
    image: '/showcase/stack-google-ads.jpg',
    alt: 'Minimalist architectural desk with glowing laptop representing Google Ads growth',
    to: '/services/digital-marketing',
    cta: 'Explore Google Ads',
  },
  {
    number: '04',
    eyebrow: 'Web & Organic',
    title: 'Website Design & SEO',
    desc: 'Fast, calm, mobile-friendly websites built to build trust, rank organically on Google, and convert visitors.',
    points: ['Clean mobile-first design', 'Technical speed & on-page SEO', 'Lead-focused structure & flow'],
    image: '/showcase/stack-web-seo.jpg',
    alt: 'Minimalist designer studio desk representing Website Design and SEO craft',
    to: '/services/website-design',
    cta: 'Explore Web Design',
  },
];

function StackCard({ card, index, total, progress }) {
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const topOffset = 82 + index * 14;

  return (
    <div
      className="sticky"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="chamfer-card group overflow-hidden border border-black/15 bg-white shadow-[0_22px_50px_-24px_rgba(0,0,0,0.28)] transition-colors duration-300 dark:border-ivory/15 dark:bg-[#0F0E0D] dark:shadow-[0_28px_60px_-22px_rgba(0,0,0,0.8)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Editorial visual */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-soft dark:bg-[#161513] lg:aspect-auto lg:min-h-[370px]">
            <img
              src={card.image}
              alt={card.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-signature group-hover:scale-[1.04]"
            />
            <span className="absolute left-4 top-4 inline-flex items-center border border-ivory/25 bg-black/70 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
              {card.number} / 0{total}
            </span>
          </div>

          {/* Calm editorial copy */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3">
              <span className="eyebrow flex items-center gap-3">
                <span className="h-px w-7 bg-gold-500" />
                {card.eyebrow}
              </span>
              <h3 className="font-display text-[1.65rem] leading-[1.12] text-charcoal dark:text-ivory sm:text-[2.05rem]">
                {card.title}
              </h3>
              <p className="max-w-md text-[14.5px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                {card.desc}
              </p>

              <ul className="mt-2 flex flex-col gap-2 border-t border-black/10 pt-4 dark:border-ivory/10">
                {card.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-2.5 text-[13.5px] text-charcoal dark:text-ivory/90"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-600 dark:bg-gold-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-black/10 pt-4 dark:border-ivory/10">
              <Link
                to={card.to}
                className="group/link inline-flex items-center gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-charcoal transition-colors hover:text-gold-600 dark:text-ivory dark:hover:text-gold-400"
              >
                <span>{card.cta}</span>
                <ArrowRight
                  size={15}
                  className="text-gold-600 transition-transform duration-300 group-hover/link:translate-x-1 dark:text-gold-400"
                />
              </Link>
              <span className="font-display text-[22px] text-gold-600/45 dark:text-gold-400/35">
                {card.number}
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ServiceStack() {
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="featured-work"
      aria-label="Core services showcase"
      className="section-pad border-b border-black/10 bg-paper/78 py-12 dark:border-ivory/10 dark:bg-ink-soft/72 lg:py-16"
    >
      <SectionHeading
        eyebrow="In Focus"
        title="How We Grow Your Business"
        description="Scroll through the four core systems we use to bring steady calls, leads and rankings."
        className="mb-8 sm:mb-10"
      />

      {/* Stack container — intentionally NO overflow-hidden so position: sticky works cleanly */}
      <div
        ref={stackRef}
        className="mx-auto flex max-w-5xl flex-col gap-6 pb-4 sm:gap-8 lg:gap-10"
      >
        {STACK_CARDS.map((card, index) => (
          <StackCard
            key={card.number}
            card={card}
            index={index}
            total={STACK_CARDS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
