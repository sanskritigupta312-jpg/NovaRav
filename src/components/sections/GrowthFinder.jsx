import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, MessageCircle, Search, Share2, Target } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { brand } from '../../data/content';

const GOALS = [
  {
    id: 'leads',
    label: 'More Leads',
    icon: Target,
    service: 'Performance Marketing & SEM',
    time: 'Signal in 2–4 weeks',
    summary: 'High-intent Google & Meta ads built to bring steady inquiries straight to your phone or WhatsApp.',
    steps: ['Audit offer & landing page', 'Launch targeted ad sets', 'Optimize weekly for lower cost'],
    link: '/services/digital-marketing',
    contactService: 'Google / Meta Ads',
  },
  {
    id: 'seo',
    label: 'Rank on Google',
    icon: Search,
    service: 'Search Engine Optimization',
    time: 'Compounds in 3–6 months',
    summary: 'Fix technical gaps, target real buyer keywords and build steady organic traffic without ad spend.',
    steps: ['Technical site & speed check', 'Keyword & content plan', 'On-page & local Google Maps SEO'],
    link: '/services/seo-services',
    contactService: 'SEO',
  },
  {
    id: 'website',
    label: 'New Website',
    icon: Globe,
    service: 'Web Design & Development',
    time: 'Live in 2–4 weeks',
    summary: 'A fast, mobile-friendly site designed to build trust and turn visitors into real calls.',
    steps: ['Clean structure & copy flow', 'Custom mobile-first design', 'Launch with speed & SEO ready'],
    link: '/services/website-design',
    contactService: 'Website Design',
  },
  {
    id: 'social',
    label: 'Grow Social',
    icon: Share2,
    service: 'Social & Content Marketing',
    time: 'Active in 1–2 weeks',
    summary: 'Consistent reels, posts and brand visuals that keep your business visible and memorable.',
    steps: ['Monthly content calendar', 'Reels & creative production', 'Community growth & reporting'],
    link: '/services',
    contactService: 'Social Media',
  },
];

export default function GrowthFinder() {
  const [selectedId, setSelectedId] = useState(GOALS[0].id);
  const current = GOALS.find((g) => g.id === selectedId) || GOALS[0];
  const CurrentIcon = current.icon;

  return (
    <section className="section-pad border-b border-charcoal/15 py-10 dark:border-ivory/10">
      <SectionHeading
        eyebrow="Interactive Guide"
        title="Find Your Plan"
        description="Pick your main goal to see the best starting service and next steps."
        className="mb-8"
      />

      <div className="card minimal-band-bg overflow-hidden p-5 sm:p-6">
        {/* Goal selector pills with sliding active highlight */}
        <div
          role="tablist"
          aria-label="Choose your business goal"
          className="mb-6 flex flex-wrap gap-2"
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
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                  isActive
                    ? 'border-gold-400 text-ink'
                    : 'border-charcoal/15 text-charcoal-muted hover:border-gold-500/40 hover:text-charcoal dark:border-ivory/15 dark:text-ivory-muted dark:hover:text-ivory'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="goal-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gold-gradient shadow-gold"
                  />
                )}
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
                    `Hi Novarav — my goal is "${current.label}". I'd like to discuss ${current.service}.`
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
