import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from '../ui/Logo';
import ThemeToggle from './ThemeToggle';
import { navLinks } from '../../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close mobile menu on Escape key for keyboard accessibility
  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-paper/85 dark:bg-ink/85 backdrop-blur-lg border-b border-charcoal/10 dark:border-ivory/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="section-pad flex h-16 items-center justify-between">
        <Logo size="sm" />

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const isCurrent =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={`relative py-1 font-mono text-[12px] font-medium uppercase tracking-widest2 transition-colors duration-300 ${
                  isCurrent
                    ? 'text-gold-700 dark:text-gold-400'
                    : 'text-charcoal dark:text-ivory/85 hover:text-gold-700 dark:hover:text-gold-400'
                }`}
              >
                {link.label}
                {isCurrent && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-gold-gradient"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <ThemeToggle />
          <Link to="/contact" className="btn-primary !px-5 !py-2.5 text-xs">
            Start a project
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 dark:border-ivory/15 text-charcoal dark:text-ivory"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-16 bottom-0 bg-ink/50 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden border-t border-charcoal/10 bg-paper dark:border-ivory/10 dark:bg-ink lg:hidden"
            >
              <nav className="section-pad flex flex-col gap-1 py-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-charcoal/10 dark:border-ivory/10 py-4 font-display text-2xl ${
                          isActive ? 'text-gold-700 dark:text-gold-400' : 'text-charcoal dark:text-ivory'
                        }`
                      }
                    >
                      {link.label}
                      <ArrowUpRight size={20} className="opacity-40" />
                    </NavLink>
                  </motion.div>
                ))}
                <Link to="/contact" className="btn-primary mt-6 w-full">
                  Start a project
                  <ArrowUpRight size={15} />
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Thin metallic gold scroll progress indicator along bottom of sticky navbar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressX, transformOrigin: '0% 50%' }}
        className="pointer-events-none h-[2px] w-full bg-gold-gradient opacity-80"
      />
    </header>
  );
}
