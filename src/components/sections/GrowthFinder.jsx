import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Megaphone, MessageCircle, Search, Target } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { brand } from '../../data/content';

const GOALS = [
  {
    id: 'gmb-seo',
    label: 'GMB SEO',
    icon: MapPin,
    service: 'GMB SEO (Google My Business)',
    time: 'Signal in 3–6 weeks',
    summary: 'Optimize your Google Business Profile to rank higher on Google Maps and bring more local calls and visits.',
    steps: ['Audit & optimize your GMB profile', 'Add local keywords, posts & photos', 'Track calls, directions & reviews'],
    link: '/services/seo-services',
    contactService: 'GMB SEO',
  },
  {
    id: 'meta-ads',
    label: 'Meta Ads',
    icon: Megaphone,
    service: 'Meta Ads (Instagram & Facebook)',
    time: 'Signal in 1–2 weeks',
    summary: 'Targeted Instagram and Facebook ad campaigns built to bring steady leads and WhatsApp inquiries.',
    steps: ['Audience targeting & ad creative setup', 'Launch lead & WhatsApp campaigns', 'Weekly testing for lower cost per lead'],
    link: '/services/digital-marketing',
    contactService: 'Meta Ads',
  },
  {
    id: 'google-ads',
    label: 'Google Ads',
    icon: Target,
    service: 'Google Ads (Search & Display)',
    time: 'Signal in 1–2 weeks',
    summary: 'High-intent Google search and call ads that put your business in front of ready-to-buy customers.',
    steps: ['Keyword research & campaign setup', 'Launch high-intent search & call ads', 'Optimize bids weekly for better ROI'],
    link: '/services/digital-marketing',
    contactService: 'Google Ads',
  },
  {
    id: 'website-seo',
    label: 'Website SEO',
    icon: Search,
    service: 'Website SEO',
    time: 'Compounds in 3–6 months',
    summary: 'Fix technical gaps, target buyer keywords and build steady organic traffic without paying for every click.',
    steps: ['Technical site & speed audit', 'On-page keywords & content plan', 'Backlinks & monthly ranking reports'],
    link: '/services/seo-services',
    contactService: 'Website SEO',
  },
];

export default function GrowthFinder() {
  const [selectedId, setSelectedId] = useState(GOALS[0].id);
  const current = GOALS.find((g) => g.id === selectedId) || GOALS[0];
  const CurrentIcon = current.icon;

  return (
    <section className="section-pad border-b border-black/15 bg-paper/68 py-12 dark:border-ivory/10 dark:bg-ink-soft/62 lg:py-16">
      <SectionHeading
        eyebrow="Interactive Guide"
        title="Find Your Plan"
        description="Pick a service to see how it works and what we do first."
        className="mb-8"
      />

      <div className="chamfer-card border border-black/15 bg-white p-5 dark:border-ivory/15 dark:bg-black sm:p-7">
        {/* Joined square selector tabs matching Maviinci filter chip grid */}
        <div
          role="tablist"
          aria-label="Choose a service"
          className="mb-6 flex flex-wrap"
        >
          {GOALS.map((goal) => {
            const Icon = goal.icon;
            const isActive = goal.id === selectedId;
            return (
              <button
                key={goal.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(goal.id)}
                className={`relative -ml-px -mt-px inline-flex items-center gap-2 border px-4 py-2.5 text-[13px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'z-10 border-black bg-black text-white dark:border-gold-400 dark:bg-gold-400 dark:text-black'
                    : 'border-black/20 bg-paper text-black/75 hover:bg-paper-soft hover:text-black dark:border-ivory/20 dark:bg-ink-soft dark:text-ivory/80 dark:hover:text-gold-400'
                }`}
              >
                <Icon size={14} className="relative z-10" />
                <span className="relative z-10">{goal.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic recommendation panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-6 border-t border-charcoal/10 pt-5 dark:border-ivory/10 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/35 bg-gold-500/10 text-gold-600 dark:text-gold-400">
                  <CurrentIcon size={16} />
                </span>
                <span className="font-display text-xl font-medium text-charcoal dark:text-ivory">
                  {current.service}
                </span>
                <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold-600 dark:text-gold-400">
                  {current.time}
                </span>
              </div>
              <p className="max-w-xl text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted">
                {current.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
                    `Hi Novarav — I'm interested in ${current.label}. I'd like to discuss ${current.service}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !px-5 !py-2.5 text-[13px]"
                >
                  <MessageCircle size={14} />
                  Ask on WhatsApp
                </a>
                <Link
                  to={`/contact?service=${encodeURIComponent(current.contactService)}`}
                  className="btn-outline !px-5 !py-2.5 text-[13px]"
                >
                  Get a plan
                  <ArrowUpRight size={14} />
                </Link>
                <Link to={current.link} className="btn-ghost !px-3 !py-2.5 text-[13px]">
                  Explore service
                </Link>
              </div>
            </div>

            <ol className="flex flex-col gap-2.5 rounded-xl border border-charcoal/10 bg-paper-soft/50 p-4 dark:border-ivory/10 dark:bg-ink/60">
              {current.steps.map((step, idx) => (
                <li key={step} className="flex items-center gap-3 text-[13px] text-charcoal dark:text-ivory">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 font-mono text-[10px] text-gold-600 dark:text-gold-400">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
