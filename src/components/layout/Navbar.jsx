import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Mail,
  MessageCircle,
  Moon,
  Phone,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import Logo from '../ui/Logo';
import { brand, navLinks } from '../../data/content';
import { useTheme } from '../../hooks/useTheme';

const SERVICE_LINKS = [
  { label: 'SEO Services', to: '/services/seo-services' },
  { label: 'Digital Marketing', to: '/services/digital-marketing' },
  { label: 'Website Design', to: '/services/website-design' },
  { label: 'View all services', to: '/services' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 160 && y > lastY + 4 && !open) {
        setHidden(true);
      } else if (y < lastY - 4 || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  // Close drawer on route navigation
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    brand.whatsappDefaultMessage
  )}`;

  const isActivePath = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  const handleNavClick = () => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Portal the drawer & backdrop directly to document.body so <header>'s
  // backdrop-filter never traps the fixed overlay or weakens the page blur.
  const drawerPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <>
                {/* Full-screen blurred backdrop over the entire page */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setOpen(false)}
                  aria-hidden="true"
                  className="fixed inset-0 z-[90] bg-ink/55 dark:bg-ink/70"
                  style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
                />

                <motion.aside
                  id="site-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Site navigation"
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed inset-y-0 left-0 z-[100] flex h-[100dvh] w-[88vw] max-w-[360px] flex-col border-r border-charcoal/15 bg-paper text-charcoal shadow-2xl dark:border-ivory/10 dark:bg-[#0B0B0E] dark:text-ivory"
                >
                  {/* Drawer Header */}
                  <div className="flex h-16 shrink-0 items-center justify-between border-b border-charcoal/10 px-5 dark:border-ivory/10">
                    <Logo size="sm" />
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close navigation menu"
                      className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-charcoal/15 text-charcoal transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ivory/15 dark:text-ivory dark:hover:border-gold-400 dark:hover:text-gold-400"
                    >
                      <X size={18} strokeWidth={1.7} />
                    </button>
                  </div>

                  {/* Drawer Scrollable Content */}
                  <div className="flex-1 overflow-y-auto px-5 py-5">
                    {/* Featured dashed highlight card */}
                    <Link
                      to="/results"
                      onClick={handleNavClick}
                      className="group relative mb-6 block overflow-hidden rounded-[3px] bg-paper-soft p-1.5 transition-colors dark:bg-[#191A1F]"
                    >
                      <div className="flex items-center justify-between rounded-[2px] border border-dashed border-gold-500/45 bg-gold-500/10 px-4 py-3.5 transition-colors group-hover:border-gold-500 dark:border-gold-400/35 dark:bg-gold-500/10">
                        <div>
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest2 text-gold-700 dark:text-gold-400">
                            Client Results
                          </span>
                          <span className="mt-1 block font-display text-lg font-medium text-charcoal dark:text-ivory">
                            See real growth proof
                          </span>
                        </div>
                        <ArrowRight
                          size={17}
                          className="shrink-0 text-gold-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-gold-400"
                        />
                      </div>
                    </Link>

                    {/* Primary Navigation List */}
                    <span className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-widest2 text-gold-700 dark:text-gold-400">
                      Explore
                    </span>

                    <nav className="flex flex-col" aria-label="Drawer navigation">
                      {navLinks.map((link) => {
                        const active = isActivePath(link.to);

                        // Services link opens /services directly; right chevron toggles submenu
                        if (link.to === '/services') {
                          return (
                            <div
                              key={link.to}
                              className="border-b border-charcoal/10 dark:border-ivory/10"
                            >
                              <div className="flex items-center justify-between">
                                <NavLink
                                  to="/services"
                                  onClick={handleNavClick}
                                  className={`flex-1 py-3.5 font-display text-[19px] transition-colors ${
                                    active
                                      ? 'text-gold-700 dark:text-gold-400'
                                      : 'text-charcoal hover:text-gold-700 dark:text-ivory dark:hover:text-gold-400'
                                  }`}
                                >
                                  {link.label}
                                </NavLink>
                                <button
                                  type="button"
                                  onClick={() => setServicesOpen((v) => !v)}
                                  aria-label={
                                    servicesOpen
                                      ? 'Collapse services submenu'
                                      : 'Expand services submenu'
                                  }
                                  aria-expanded={servicesOpen}
                                  className="flex h-10 w-10 items-center justify-center rounded-[3px] text-charcoal-muted transition-colors hover:bg-gold-500/10 hover:text-gold-700 dark:text-ivory-muted dark:hover:text-gold-400"
                                >
                                  <ChevronDown
                                    size={16}
                                    className={`transition-transform duration-300 ${
                                      servicesOpen ? 'rotate-180 text-gold-600 dark:text-gold-400' : ''
                                    }`}
                                  />
                                </button>
                              </div>

                              <AnimatePresence initial={false}>
                                {servicesOpen && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden"
                                  >
                                    <div className="flex flex-col gap-1 pb-3.5 pl-3">
                                      {SERVICE_LINKS.map((sub) => (
                                        <Link
                                          key={sub.to}
                                          to={sub.to}
                                          onClick={handleNavClick}
                                          className="flex items-center justify-between py-1.5 text-[13px] text-charcoal-muted transition-colors hover:text-gold-700 dark:text-ivory-muted dark:hover:text-gold-300"
                                        >
                                          <span>{sub.label}</span>
                                          <ArrowRight size={13} className="opacity-50" />
                                        </Link>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        }

                        return (
                          <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={handleNavClick}
                            className={`flex items-center justify-between border-b border-charcoal/10 py-3.5 font-display text-[19px] transition-colors dark:border-ivory/10 ${
                              active
                                ? 'text-gold-700 dark:text-gold-400'
                                : 'text-charcoal hover:text-gold-700 dark:text-ivory dark:hover:text-gold-400'
                            }`}
                          >
                            <span>{link.label}</span>
                            <ChevronRight size={16} className="opacity-50" />
                          </NavLink>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Drawer Pinned Footer */}
                  <div className="shrink-0 border-t border-charcoal/10 px-5 pt-4 pb-5 dark:border-ivory/10">
                    <div className="flex items-stretch gap-2.5">
                      <Link
                        to="/contact"
                        onClick={handleNavClick}
                        className="group flex flex-1 items-center gap-3 rounded-[3px] border border-gold-500/50 bg-paper-soft/60 px-3.5 py-2.5 transition-colors hover:border-gold-500 dark:border-gold-400/45 dark:bg-ink-soft/60"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-gold-500/35 bg-gold-500/15 text-gold-600 dark:text-gold-400">
                          <Sparkles size={16} strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] font-semibold leading-tight text-charcoal dark:text-ivory">
                            Start a project
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-charcoal-muted dark:text-ivory-muted">
                            Reply in 1 business day
                          </span>
                        </span>
                      </Link>

                      <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                        className="flex w-12 shrink-0 items-center justify-center rounded-[3px] border border-charcoal/15 text-charcoal transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ivory/15 dark:text-ivory dark:hover:border-gold-400 dark:hover:text-gold-400"
                      >
                        {isDark ? (
                          <Sun size={18} strokeWidth={1.65} />
                        ) : (
                          <Moon size={18} strokeWidth={1.65} />
                        )}
                      </button>
                    </div>

                    {/* Quick contact strip */}
                    <div className="mt-4 flex items-center justify-between gap-2 text-[11px] font-medium text-charcoal dark:text-ivory/85">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-700 dark:hover:text-gold-400"
                      >
                        <MessageCircle size={14} className="text-gold-600 dark:text-gold-400" />
                        WhatsApp
                      </a>
                      <a
                        href={`tel:${brand.phoneHref}`}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-700 dark:hover:text-gold-400"
                      >
                        <Phone size={14} className="text-gold-600 dark:text-gold-400" />
                        Call us
                      </a>
                      <a
                        href={`mailto:${brand.email}`}
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-700 dark:hover:text-gold-400"
                      >
                        <Mail size={14} className="text-gold-600 dark:text-gold-400" />
                        Email
                      </a>
                    </div>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-signature ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'border-b border-black/15 bg-paper dark:border-ivory/12 dark:bg-black'
            : 'border-b border-black/10 bg-paper/95 backdrop-blur-md dark:border-ivory/10 dark:bg-black/95'
        }`}
      >
        {/* Responsive 3-column luxury bar:
            Mobile/Tablet (<lg): Menu left · Centered Brand · Utility Icons right
            Desktop (lg+): Logo left · Centered Nav Links (no hamburger) · Utility Icons right */}
        <div className="section-pad grid h-[64px] grid-cols-[1fr_auto_1fr] items-center gap-2 lg:gap-6">
          {/* Left: hamburger on mobile/tablet, logo on desktop */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="site-drawer"
              onClick={() => setOpen((v) => !v)}
              className="-ml-1.5 flex h-10 w-11 items-center justify-center rounded-[3px] text-[#000000] transition-colors duration-200 hover:text-gold-600 dark:text-[#FFFFFF] dark:hover:text-gold-400 lg:hidden"
            >
              <svg
                viewBox="0 0 28 20"
                width="26"
                height="19"
                fill="none"
                aria-hidden="true"
              >
                <line x1="1" y1="3" x2="27" y2="3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" />
                <line x1="1" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" />
                <line x1="1" y1="17" x2="27" y2="17" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" />
              </svg>
            </button>

            <div className="hidden lg:flex lg:items-center">
              <Logo size="md" showMark={false} />
            </div>
          </div>

          {/* Center: wordmark on mobile/tablet, menu links on desktop */}
          <div className="flex items-center justify-center">
            <div className="lg:hidden">
              <Logo size="md" showMark={false} />
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-2"
            >
              {navLinks.map((link) => {
                const active = isActivePath(link.to);
                const linkClasses = `relative inline-flex h-[40px] items-center gap-1 whitespace-nowrap px-3 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 xl:px-3.5 ${
                  active
                    ? 'text-gold-600 dark:text-gold-400'
                    : 'text-[#000000] hover:text-gold-600 dark:text-[#FFFFFF] dark:hover:text-gold-400'
                }`;

                if (link.to === '/services') {
                  return (
                    <div key={link.to} className="group/services relative">
                      <NavLink to="/services" onClick={handleNavClick} className={linkClasses}>
                        <span>{link.label}</span>
                        <ChevronDown
                          size={13}
                          strokeWidth={2}
                          className="opacity-70 transition-transform duration-200 group-hover/services:rotate-180"
                        />
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-3 bottom-1 h-[1.5px] bg-gold-600 dark:bg-gold-400 xl:inset-x-3.5"
                          />
                        )}
                      </NavLink>

                      {/* Clean architectural dropdown on hover/focus */}
                      <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover/services:pointer-events-auto group-hover/services:visible group-hover/services:opacity-100 group-focus-within/services:pointer-events-auto group-focus-within/services:visible group-focus-within/services:opacity-100">
                        <div className="border border-black/15 bg-paper py-1.5 shadow-xl dark:border-ivory/15 dark:bg-[#0F0E0D]">
                          {SERVICE_LINKS.map((sub) => (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              onClick={handleNavClick}
                              className="flex items-center justify-between px-4 py-2.5 text-[12.5px] font-medium text-charcoal transition-colors hover:bg-gold-500/10 hover:text-gold-600 dark:text-ivory/90 dark:hover:bg-gold-400/10 dark:hover:text-gold-400"
                            >
                              <span>{sub.label}</span>
                              <ArrowRight size={13} className="opacity-60" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <NavLink key={link.to} to={link.to} onClick={handleNavClick} className={linkClasses}>
                    <span>{link.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-1 h-[1.5px] bg-gold-600 dark:bg-gold-400 xl:inset-x-3.5"
                      />
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Right: large crisp pure-white utility icons */}
          <div className="flex items-center justify-end gap-2 sm:gap-4">
            <a
              href={`tel:${brand.phoneHref}`}
              aria-label="Call Novarav"
              className="hidden h-10 w-10 items-center justify-center rounded-[3px] text-[#000000] transition-colors duration-200 hover:text-gold-600 dark:text-[#FFFFFF] dark:hover:text-gold-400 sm:flex"
            >
              <Phone size={23} strokeWidth={1.85} />
            </a>

            <Link
              to="/contact"
              aria-label="Start a project"
              className="hidden h-10 w-10 items-center justify-center rounded-[3px] text-[#000000] transition-colors duration-200 hover:text-gold-600 dark:text-[#FFFFFF] dark:hover:text-gold-400 sm:flex"
            >
              <Mail size={23} strokeWidth={1.85} />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              aria-pressed={isDark}
              className="-mr-1.5 flex h-10 w-10 items-center justify-center rounded-[3px] text-[#000000] transition-colors duration-200 hover:text-gold-600 dark:text-[#FFFFFF] dark:hover:text-gold-400"
            >
              {isDark ? <Sun size={23} strokeWidth={1.85} /> : <Moon size={23} strokeWidth={1.85} />}
            </button>
          </div>
        </div>

        {/* Thin metallic gold / bronze scroll progress bar along bottom edge */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressX, transformOrigin: '0% 50%' }}
          className="pointer-events-none h-[2px] w-full bg-gold-gradient opacity-80"
        />
      </header>

      {drawerPortal}
    </>
  );
}
