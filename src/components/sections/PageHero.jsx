import { motion } from 'framer-motion';

export default function PageHero({ eyebrow, title, description, showDivider = true }) {
  return (
    <section
      className={`relative overflow-hidden pt-28 pb-10 sm:pt-32 ${
        showDivider ? 'border-b border-charcoal/15 dark:border-ivory/10' : ''
      }`}
    >
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="section-pad relative flex flex-col items-start gap-2.5">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow flex items-center gap-3"
        >
          <span className="h-px w-8 bg-gold-500" />
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-display-lg font-display font-medium text-balance text-charcoal dark:text-ivory max-w-3xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-[13px] leading-relaxed text-charcoal-muted dark:text-ivory-muted"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
