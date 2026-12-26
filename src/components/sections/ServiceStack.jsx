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
    desc: 'Show up first on Google Maps and turn local searches into steady phone calls.',
    points: ['Complete profile optimization', 'Local keywords, posts & reviews', 'Monthly call & direction tracking'],
    image: '/showcase/stack-gmb-seo.jpg',
    alt: 'GMB and Local SEO service graphic',
    to: '/services/seo-services',
    cta: 'Explore SEO',
  },
  {
    number: '02',
    eyebrow: 'Paid Social',
    title: 'Meta Ads & Creative',
    desc: 'Instagram & Facebook ad campaigns built to bring real inquiries to your WhatsApp.',
    points: ['Targeted audience funnels', 'Ad copy & visual creatives', 'Weekly cost-per-lead optimization'],
    image: '/showcase/stack-meta-ads.jpg',
    alt: 'Meta Ads service graphic',
    to: '/services/digital-marketing',
    cta: 'Explore Meta Ads',
  },
  {
    number: '03',
    eyebrow: 'High-Intent Search',
    title: 'Google Ads & SEM',
    desc: 'Reach ready-to-buy customers the moment they search with Search & call campaigns.',
    points: ['Buyer-intent keyword targeting', 'High-converting ad extensions', 'Transparent ROI & call reporting'],
    image: '/showcase/stack-google-ads.jpg',
    alt: 'Google Ads and SEM service graphic',
    to: '/services/digital-marketing',
    cta: 'Explore Google Ads',
  },
  {
    number: '04',
    eyebrow: 'Web & Organic',
    title: 'Website Design & SEO',
    desc: 'Fast, mobile-friendly websites built to build trust, rank on Google, and convert.',
    points: ['Clean mobile-first design', 'Technical speed & on-page SEO', 'Lead-focused structure & flow'],
    image: '/showcase/stack-web-seo.jpg',
    alt: 'Website Design and SEO service graphic',
    to: '/services/website-design',
    cta: 'Explore Web Design',
  },
];

// Group cards in pairs: 2 cards side-by-side per sticky scrolling row
const CARD_PAIRS = [];
for (let i = 0; i < STACK_CARDS.length; i += 2) {
  CARD_PAIRS.push(STACK_CARDS.slice(i, i + 2));
}

function ServiceCardItem({ card }) {
  return (
    <article className="chamfer-card group flex h-full flex-col overflow-hidden border border-black/15 bg-white shadow-[0_20px_45px_-22px_rgba(0,0,0,0.28)] transition-colors duration-300 dark:border-ivory/15 dark:bg-[#0F0E0D] dark:shadow-[0_26px_55px_-22px_rgba(0,0,0,0.8)]">
      {/* Compact graphic visual — object-contain so zero text/edges ever get cropped */}
      <div className="relative flex aspect-[16/9] max-h-[240px] w-full items-center justify-center overflow-hidden bg-[#060606] sm:max-h-[260px] lg:max-h-[300px]">
        <img
          src={card.image}
          alt={card.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-700 ease-signature group-hover:scale-[1.03]"
        />
      </div>

      {/* Compact copy */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5 sm:p-4">
        <div className="flex flex-col gap-1.5">
          <span className="eyebrow flex items-center gap-2.5 text-[10px]">
            <span className="h-px w-6 bg-gold-500" />
            {card.eyebrow}
          </span>
          <h3 className="font-display text-[1.25rem] font-medium leading-tight text-charcoal dark:text-ivory sm:text-[1.4rem]">
            {card.title}
          </h3>
          <p className="text-[13px] leading-snug text-charcoal-muted dark:text-ivory-muted">
            {card.desc}
          </p>

          <ul className="mt-1 flex flex-col gap-1 border-t border-black/10 pt-2 dark:border-ivory/10">
            {card.points.map((pt) => (
              <li
                key={pt}
                className="flex items-center gap-2 text-[12.5px] text-charcoal dark:text-ivory/90"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-600 dark:bg-gold-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-black/10 pt-2.5 dark:border-ivory/10">
          <Link
            to={card.to}
            className="group/link inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal transition-colors hover:text-gold-600 dark:text-ivory dark:hover:text-gold-400"
          >
            <span>{card.cta}</span>
            <ArrowRight
              size={14}
              className="text-gold-600 transition-transform duration-300 group-hover/link:translate-x-1 dark:text-gold-400"
            />
          </Link>
          <span className="font-display text-[18px] text-gold-600/45 dark:text-gold-400/35">
            {card.number}
          </span>
        </div>
      </div>
    </article>
  );
}

function StackRow({ pair, index, total, progress }) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const topOffset = 76 + index * 14;

  return (
    <div
      className="sticky"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4"
      >
        {pair.map((card) => (
          <ServiceCardItem key={card.number} card={card} />
        ))}
      </motion.div>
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
      className="section-pad border-b border-black/10 bg-paper/80 py-5 dark:border-ivory/10 dark:bg-ink-soft/75"
    >
      <SectionHeading
        eyebrow="In Focus"
        title="How We Grow Your Business"
        description="Scroll through the four core systems we use to bring steady calls, leads and rankings."
        className="mb-4"
      />

      {/* Sticky 2-up card rows — full .section-pad width */}
      <div ref={stackRef} className="flex w-full flex-col gap-5 sm:gap-6">
        {CARD_PAIRS.map((pair, index) => (
          <StackRow
            key={index}
            pair={pair}
            index={index}
            total={CARD_PAIRS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
