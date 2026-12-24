import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, MessageCircle, Phone, Plus } from 'lucide-react';
import { useState } from 'react';
import Logo from '../ui/Logo';
import { brand, navLinks, services } from '../../data/content';

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Refund Policy', to: '/refund-policy' },
];

const SERVICE_SLUG_MAP = {
  'web-design': '/services/website-design',
  seo: '/services/seo-services',
  'performance-marketing': '/services/digital-marketing',
};

function FooterAccordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ivory/10 md:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-3.5 text-left md:pointer-events-none md:cursor-default md:py-0 md:pb-4"
      >
        <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-400">
          {title}
        </span>
        <Plus
          size={15}
          className={`text-gold-400 transition-transform duration-300 md:hidden ${
            open ? 'rotate-45' : ''
          }`}
        />
      </button>
      <div className={`${open ? 'block pb-4' : 'hidden'} md:block`}>{children}</div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    brand.whatsappDefaultMessage
  )}`;

  return (
    <footer className="relative overflow-hidden border-t border-gold-400/20 bg-[#0F0E0D] text-ivory">
      <div className="section-pad relative z-10 pt-12 pb-8">
        {/* Top Row: Motto left + quick WhatsApp/Project enquiry tag right */}
        <div className="flex flex-col justify-between gap-8 border-b border-[rgba(212,169,95,0.16)] pb-10 lg:flex-row lg:items-end">
          <div className="flex max-w-md flex-col gap-3">
            <Logo size="sm" invert />
            <p className="font-display text-[26px] leading-[1.15] text-white sm:text-[30px]">
              Attention is <span className="italic text-gold-400">earned.</span>
            </p>
            <p className="text-[13.5px] leading-relaxed text-[#f6f0e6b8]">
              Brand, web, SEO and performance marketing under one roof — built for measurable growth, not vanity metrics.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 lg:w-auto lg:min-w-[380px]">
            <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.22em] text-gold-400">
              Start a conversation
            </span>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
              <a
                href={`mailto:${brand.email}`}
                className="flex h-[50px] flex-1 items-center border border-ivory/15 bg-black/50 px-4 text-[13.5px] text-ivory/85 transition-colors hover:border-gold-400/50 hover:text-white"
              >
                {brand.email}
              </a>
              <Link
                to="/contact"
                className="mv-tag-btn flex h-[50px] shrink-0 items-center justify-center px-6 text-[13.5px] font-bold tracking-[0.02em] text-black sm:pl-10 sm:pr-6"
              >
                <svg
                  viewBox="0 0 44 36"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-1/2 hidden h-[20px] w-[24px] -translate-y-1/2 text-black/28 sm:block"
                >
                  <path
                    d="M4 32 C4 16, 4.5 9, 8.5 5.5 C11.5 3, 14.5 5.5, 19.5 13 L30.5 29 C33 32.5, 36.5 32.5, 38 29 C39.5 25.5, 40 16, 40 4"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 32 C9 20, 9.5 13.5, 12.2 11 C14.2 9.2, 16 11, 20.5 17.5 L29.5 30.5 C31.5 33.2, 34 33, 35.2 30.5 C36.2 28, 36.5 18, 36.5 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.7"
                  />
                </svg>
                <span className="relative z-10">Start a project</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Sitemap Grid: 4 columns desktop, crisp + accordions on mobile */}
        <div className="grid grid-cols-1 gap-x-8 py-8 md:grid-cols-2 md:gap-y-8 lg:grid-cols-[1fr_1.15fr_1fr_1.25fr] lg:py-10">
          <FooterAccordion title="Navigate">
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[13.5px] text-[#f6f0e6b8] transition-colors hover:text-gold-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterAccordion>

          <FooterAccordion title="Services">
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={SERVICE_SLUG_MAP[s.id] || '/services'}
                    className="text-[13.5px] text-[#f6f0e6b8] transition-colors hover:text-gold-400"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterAccordion>

          <FooterAccordion title="Policies">
            <ul className="flex flex-col gap-2.5">
              {legalLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[13.5px] text-[#f6f0e6b8] transition-colors hover:text-gold-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterAccordion>

          <FooterAccordion title="Contact Us">
            <ul className="flex flex-col gap-2.5 text-[13.5px] text-[#f6f0e6b8]">
              <li>
                <a
                  href={`tel:${brand.phoneHref}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold-400"
                >
                  <Phone size={14} className="shrink-0 text-gold-400" />
                  {brand.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold-400"
                >
                  <MessageCircle size={14} className="shrink-0 text-gold-400" />
                  WhatsApp Chat
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold-400"
                >
                  <Mail size={14} className="shrink-0 text-gold-400" />
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gold-400" />
                <span>{brand.address}</span>
              </li>
            </ul>
          </FooterAccordion>
        </div>

        {/* Social & Trust Strip */}
        <div className="stitch-divider-x" aria-hidden="true" />
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.2em] text-gold-400">
              Connect
            </span>
            {brand.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 items-center justify-center border border-ivory/15 bg-black/50 px-3.5 text-[12px] font-medium text-ivory/85 transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                {s.label}
              </a>
            ))}
            <a
              href={brand.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 items-center justify-center border border-ivory/15 bg-black/50 px-3.5 text-[12px] font-medium text-ivory/85 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              Google Maps
            </a>
          </div>

          <span className="text-[12px] text-[#f6f0e6b8]">
            Led by{' '}
            <a
              href={brand.founderPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-400 hover:underline"
            >
              {brand.founder}
            </a>
          </span>
        </div>

        {/* Copyright + sharp square back-to-top button */}
        <div className="flex items-center justify-between gap-4 border-t border-ivory/10 pt-5 pb-6 text-[12px] text-[#f6f0e6b8]">
          <span>
            © {year} {brand.name}. All rights reserved.
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ivory/20 bg-black text-ivory transition-colors hover:border-gold-400 hover:text-gold-400"
          >
            <ArrowUp size={15} />
          </button>
        </div>

        {/* Oversized Maviinci-style edge-to-edge solid pure-white geometric NOVARAV wordmark */}
        <div className="pt-2 pb-4" aria-hidden="true">
          <svg
            viewBox="0 0 182 22"
            fill="none"
            className="mx-auto block h-auto w-full max-w-[1600px] text-white"
            preserveAspectRatio="xMidYMid meet"
          >
            <g
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              {/* N */}
              <path d="M2 19.5V2.5L17.5 19.5V2.5" />
              {/* O */}
              <rect x="28" y="2.5" width="18" height="17" rx="6" />
              {/* V */}
              <path d="M55.5 2.5L64.5 19.5L73.5 2.5" />
              {/* A */}
              <path d="M81.5 19.5L90.5 2.5L99.5 19.5" />
              {/* R */}
              <path d="M110 19.5V2.5H119.5C123.5 2.5 125.5 4.6 125.5 7.4C125.5 10.2 123.5 12.2 119.5 12.2H110M119 12.2L126 19.5" />
              {/* A */}
              <path d="M135 19.5L144 2.5L153 19.5" />
              {/* V */}
              <path d="M161 2.5L170 19.5L179 2.5" />
            </g>
          </svg>
        </div>

        <div className="stitch-divider-x" aria-hidden="true" />
      </div>
    </footer>
  );
}
