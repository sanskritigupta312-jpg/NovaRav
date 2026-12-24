import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import Logo from '../ui/Logo';
import { brand, navLinks, services } from '../../data/content';

// Minimal inline SVG icons for socials (tree-shakeable, no extra dep)
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.74-8.855L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socialIconMap = {
  'Instagram': InstagramIcon,
  'LinkedIn': LinkedInIcon,
  'Twitter / X': XIcon,
};

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Refund Policy', to: '/refund-policy' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="relative overflow-hidden border-t border-charcoal/20 bg-paper-soft text-charcoal dark:border-ivory/10 dark:bg-ink-soft/85 dark:text-ivory">
      {/* Mobile (< md): bespoke portrait gold-silk artwork matching the mobile hero */}
      <img
        src="/footer-mobile-light.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 block h-full w-full object-cover object-bottom md:hidden dark:hidden"
      />
      <img
        src="/footer-mobile-dark.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-bottom opacity-90 dark:block md:dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper-soft/20 via-transparent to-paper-soft/45 dark:from-ink-soft/30 dark:via-ink-soft/15 dark:to-ink-soft/55 md:hidden"
      />

      {/* Desktop (md+): existing wide growth-themed background artwork */}
      <img
        src="/footer-bg-light.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-bottom md:block md:dark:hidden"
      />
      <img
        src="/footer-bg-dark.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-bottom opacity-35 md:dark:block"
      />

      <div className="section-pad relative z-10 py-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          {/* Brand column */}
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1 lg:gap-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-charcoal-muted dark:text-ivory-muted">
              A digital agency for brands who&rsquo;d rather be remembered than just seen —
              strategy, design and performance marketing under one roof.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 pt-1">
              {brand.socials.map((s) => {
                const Icon = socialIconMap[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/25 text-charcoal-muted transition-colors duration-300 hover:border-gold-700 hover:text-gold-700 dark:border-ivory/15 dark:text-ivory-muted dark:hover:border-gold-500 dark:hover:text-gold-400"
                    aria-label={`Novarav on ${s.label}`}
                  >
                    {Icon ? <Icon /> : s.label.slice(0, 1)}
                  </a>
                );
              })}
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(brand.whatsappDefaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/25 text-charcoal-muted transition-colors duration-300 hover:border-[#25D366] hover:text-[#1A9A48] dark:border-ivory/15 dark:text-ivory-muted dark:hover:border-[#25D366] dark:hover:text-[#25D366]"
                aria-label="Chat with Novarav on WhatsApp"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div className="flex flex-col gap-3 lg:gap-4">
            <span className="eyebrow">Navigate</span>
            <ul className="flex flex-col gap-2.5 lg:gap-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-charcoal-muted transition-colors duration-300 hover:text-gold-700 dark:text-ivory-muted dark:hover:text-gold-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-3 lg:gap-4">
            <span className="eyebrow">Services</span>
            <ul className="flex flex-col gap-2.5 lg:gap-3">
              {services.slice(0, 5).map((s) => {
                const slugMap = {
                  'web-design': '/services/website-design',
                  seo: '/services/seo-services',
                  'performance-marketing': '/services/digital-marketing',
                };
                return (
                  <li key={s.id}>
                    <Link
                      to={slugMap[s.id] || '/services'}
                      className="text-sm text-charcoal-muted transition-colors duration-300 hover:text-gold-700 dark:text-ivory-muted dark:hover:text-gold-300"
                    >
                      {s.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 flex flex-col gap-3 lg:col-span-1 lg:gap-4">
            <span className="eyebrow">Get in touch</span>
            <ul className="flex flex-col gap-2.5 text-sm text-charcoal-muted dark:text-ivory-muted lg:gap-3">
              <li>
                <a href={`mailto:${brand.email}`} className="flex items-center gap-2 transition-colors hover:text-gold-700 dark:hover:text-gold-300">
                  <Mail size={14} className="text-gold-700 dark:text-gold-500" /> {brand.email}
                </a>
              </li>
              <li>
                <a href={`tel:${brand.phoneHref}`} className="flex items-center gap-2 transition-colors hover:text-gold-700 dark:hover:text-gold-300">
                  <Phone size={14} className="text-gold-700 dark:text-gold-500" /> {brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gold-700 dark:text-gold-500" /> {brand.address}
              </li>
              <li>
                <a
                  href={brand.gmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-gold-700 transition-colors hover:underline dark:font-normal dark:text-gold-400 dark:hover:text-gold-300"
                >
                  View on Google Maps <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal strip */}
      <div className="relative z-10 border-t border-charcoal/15 dark:border-ivory/10">
        <div className="section-pad flex flex-col gap-4 py-6 text-xs text-charcoal-muted dark:text-ivory-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <span>© {year} {brand.name}. All rights reserved.</span>
            <div className="flex flex-wrap gap-4">
              {legalLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="transition-colors hover:text-gold-700 dark:hover:text-gold-300"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span>
              Designed &amp; built with intention · Led by{' '}
              <a
                href={brand.founderPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold-700 transition-colors hover:underline dark:font-normal dark:text-gold-400 dark:hover:text-gold-300"
              >
                {brand.founder}
              </a>
            </span>
            {/* Back to top */}
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/25 text-charcoal-muted transition-colors duration-300 hover:border-gold-700 hover:text-gold-700 dark:border-ivory/15 dark:text-ivory-muted dark:hover:border-gold-500 dark:hover:text-gold-400"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
