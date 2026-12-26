import RevealOnScroll from './RevealOnScroll';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  invert = false,
  lightSurface = false,
  action,
}) {
  const isCenter = align === 'center';
  const titleClass = 'font-display text-[1.45rem] sm:text-[1.75rem] font-medium leading-[1.12] tracking-[-0.015em]';
  const titleColor = invert
    ? 'text-ivory'
    : lightSurface
      ? '!text-black'
      : 'text-charcoal dark:text-ivory';
  const descColor = invert
    ? 'text-ivory-muted'
    : lightSurface
      ? '!text-[#14110dc7]'
      : 'text-charcoal-muted dark:text-ivory-muted';
  const eyebrowColor = invert
    ? '!text-gold-400'
    : lightSurface
      ? '!text-[#5A3D02]'
      : '';

  if (isCenter) {
    return (
      <div className={`mx-auto flex max-w-xl flex-col items-center gap-0.5 text-center ${className}`}>
        {eyebrow && (
          <RevealOnScroll direction="none">
            <span className={`eyebrow flex items-center gap-3 ${eyebrowColor}`}>
              <span className="h-px w-8 bg-gold-500" />
              {eyebrow}
            </span>
          </RevealOnScroll>
        )}
        {title && (
          <RevealOnScroll delay={0.05}>
            <h3 className={`${titleClass} ${titleColor} text-balance`}>
              {title}
            </h3>
          </RevealOnScroll>
        )}
        {description && (
          <RevealOnScroll delay={0.1}>
            <p className={`text-[13px] ${descColor} leading-snug text-balance`}>
              {description}
            </p>
          </RevealOnScroll>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex w-full flex-col gap-3 ${
        action ? 'sm:flex-row sm:items-end sm:justify-between' : ''
      } ${className}`}
    >
      <div className="flex flex-col items-start gap-0.5 text-left">
        {eyebrow && (
          <RevealOnScroll direction="none">
            <span className={`eyebrow flex items-center gap-3 ${eyebrowColor}`}>
              <span className="h-px w-8 bg-gold-500" />
              {eyebrow}
            </span>
          </RevealOnScroll>
        )}
        {title && (
          <RevealOnScroll delay={0.05}>
            <h3 className={`${titleClass} ${titleColor} text-balance`}>
              {title}
            </h3>
          </RevealOnScroll>
        )}
        {description && (
          <RevealOnScroll delay={0.1}>
            <p className={`max-w-xl text-[13px] ${descColor} leading-snug`}>
              {description}
            </p>
          </RevealOnScroll>
        )}
      </div>

      {action && (
        <RevealOnScroll delay={0.14} className="shrink-0">
          {action}
        </RevealOnScroll>
      )}
    </div>
  );
}
