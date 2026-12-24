import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { brand } from '../../data/content';

export default function FloatingButtons() {
  const [hoveredWa, setHoveredWa] = useState(false);
  const [hoveredCall, setHoveredCall] = useState(false);

  const waHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    brand.whatsappDefaultMessage
  )}`;
  const callHref = `tel:${brand.phoneHref}`;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6 sm:gap-3">
      {/* Call Button */}
      <div
        className="flex items-center gap-2.5"
        onMouseEnter={() => setHoveredCall(true)}
        onMouseLeave={() => setHoveredCall(false)}
      >
        <AnimatePresence>
          {hoveredCall && (
            <motion.span
              initial={{ opacity: 0, x: 8, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.95 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="hidden whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-ivory shadow-card dark:bg-paper-raised dark:text-charcoal sm:block"
            >
              Call us now
            </motion.span>
          )}
        </AnimatePresence>

        <a
          href={callHref}
          aria-label="Call Novarav"
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gold-gradient text-ink shadow-[0_8px_22px_-6px_rgba(201,162,39,0.55)] transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <Phone size={20} strokeWidth={2} className="fill-ink text-ink" />
        </a>
      </div>

      {/* WhatsApp Button */}
      <div
        className="flex items-center gap-2.5"
        onMouseEnter={() => setHoveredWa(true)}
        onMouseLeave={() => setHoveredWa(false)}
      >
        <AnimatePresence>
          {hoveredWa && (
            <motion.span
              initial={{ opacity: 0, x: 8, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.95 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="hidden whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-ivory shadow-card dark:bg-paper-raised dark:text-charcoal sm:block"
            >
              Chat on WhatsApp
            </motion.span>
          )}
        </AnimatePresence>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Novarav on WhatsApp"
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_22px_-6px_rgba(37,211,102,0.55)] transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <MessageCircle size={22} strokeWidth={2} className="fill-white text-[#25D366]" />
        </a>
      </div>
    </div>
  );
}
