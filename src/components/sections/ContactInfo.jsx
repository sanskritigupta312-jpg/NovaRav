import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight, Clock, Copy, Check } from 'lucide-react';
import RevealOnScroll from '../ui/RevealOnScroll';
import { brand } from '../../data/content';

const items = [
  {
    icon: Mail,
    label: 'Email',
    value: brand.email,
    copyValue: brand.email,
    href: `mailto:${brand.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: brand.phoneDisplay,
    copyValue: brand.phoneHref,
    href: `tel:${brand.phoneHref}`,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Message us directly',
    href: `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(brand.whatsappDefaultMessage)}`,
  },
  {
    icon: MapPin,
    label: 'Find us',
    value: brand.address,
    href: brand.gmbUrl,
  },
];

export default function ContactInfo() {
  const [copiedLabel, setCopiedLabel] = useState(null);

  async function handleCopy(label, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      window.setTimeout(() => setCopiedLabel(null), 1800);
    } catch {
      // Clipboard blocked in restricted contexts — keep link functional
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => {
        const isCopied = copiedLabel === item.label;
        return (
          <RevealOnScroll key={item.label} delay={i * 0.06}>
            <div className="group flex items-center justify-between gap-3 rounded-xl border border-charcoal/10 p-4 transition-colors duration-300 hover:border-gold-500/50 hover:bg-paper-soft dark:border-ivory/10 dark:hover:bg-ink-soft sm:p-5">
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex min-w-0 flex-1 items-center gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-charcoal/15 text-gold-500 transition-colors duration-300 group-hover:border-gold-500 group-hover:bg-gold-500/10 dark:border-ivory/15">
                  <item.icon size={17} strokeWidth={1.75} />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-widest2 text-charcoal-muted dark:text-ivory-muted">
                    {item.label}
                  </span>
                  <span className="truncate text-sm text-charcoal dark:text-ivory">{item.value}</span>
                </div>
              </a>

              <div className="flex shrink-0 items-center gap-1.5">
                {item.copyValue && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.label, item.copyValue)}
                    aria-label={`Copy ${item.label}`}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border text-[11px] transition-colors duration-200 ${
                      isCopied
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-500'
                        : 'border-charcoal/10 text-charcoal-muted hover:border-gold-500/50 hover:text-gold-500 dark:border-ivory/10 dark:text-ivory-muted'
                    }`}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                )}
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.label}`}
                  className="flex h-8 w-8 items-center justify-center text-charcoal/55 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-500 dark:text-ivory/55"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        );
      })}

      <RevealOnScroll delay={items.length * 0.06}>
        <div className="flex items-center gap-4 rounded-xl bg-ink p-4 text-ivory sm:p-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/30 text-gold-400">
            <Clock size={17} strokeWidth={1.75} />
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-widest2 text-gold-400">
              Response time
            </span>
            <span className="text-sm text-ivory">We reply within one business day</span>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
