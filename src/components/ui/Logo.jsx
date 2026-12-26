import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';

// Bespoke architectural split-ribbon N/NV monogram + wide-tracked NOVARAV wordmark
// with illuminated apex Λ in champagne gold (dark mode) / antique bronze (light mode).
const LOGO_MONOPATHS = [
  // Left vertical pillar + main center 45° diagonal ribbon
  'M6 6 L6 72 L17 61 L17 29 L72 84 L78 78 Z',
  // Lower standalone parallel 45° stub bar
  'M21.5 41.5 L21.5 53.5 L54 86 L60 80 Z',
  // Upper parallel 45° bar + right vertical pillar
  'M27 13 L33 7 L83 57 L83 19 L94 8 L94 80 Z',
];

export default function Logo({
  className = '',
  showWordmark = true,
  showMark = true,
  size = 'md',
  invert = false,
}) {
  const { theme } = useTheme();
  const isDark = invert || theme === 'dark';
  const uid = useId().replace(/:/g, '');
  const gradId = `novarav-gold-${uid}`;

  const markSize =
    size === 'sm'
      ? 'h-[22px] w-auto'
      : size === 'lg'
        ? 'h-[36px] w-auto'
        : 'h-[24px] w-auto lg:h-[26px]';
  const wordSize =
    size === 'sm'
      ? 'h-[15px] w-auto sm:h-[17px]'
      : size === 'lg'
        ? 'h-[24px] w-auto'
        : 'h-[16px] w-auto sm:h-[18px] lg:h-[19px]';
  const wordColor = invert ? 'text-[#FFFFFF]' : 'text-[#000000] dark:text-[#FFFFFF]';

  const stops = isDark
    ? ['#C99A45', '#F5E2AA', '#D8B062', '#F8E8B8', '#9D7130']
    : ['#9D7130', '#6E4C05', '#5A3D02', '#442D00', '#2B1B00'];

  return (
    <Link
      to="/"
      className={`group inline-flex shrink-0 items-center gap-2 sm:gap-2.5 ${className}`}
      aria-label="Novarav — home"
    >
      {showMark && (
        <svg
          viewBox="0 0 100 92"
          fill="none"
          aria-hidden="true"
          className={`${markSize} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        >
          <defs>
            <linearGradient id={gradId} x1="6%" y1="6%" x2="94%" y2="86%">
              <stop offset="0%" stopColor={stops[0]} />
              <stop offset="28%" stopColor={stops[1]} />
              <stop offset="50%" stopColor={stops[2]} />
              <stop offset="74%" stopColor={stops[3]} />
              <stop offset="100%" stopColor={stops[4]} />
            </linearGradient>
          </defs>
          {LOGO_MONOPATHS.map((d, i) => (
            <path key={i} d={d} fill={`url(#${gradId})`} />
          ))}
        </svg>
      )}

      {showWordmark && (
        <svg
          viewBox="0 0 182 22"
          fill="none"
          aria-hidden="true"
          className={`${wordSize} shrink-0 ${wordColor}`}
        >
          <defs>
            <linearGradient id={`${gradId}-w`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={stops[0]} />
              <stop offset="50%" stopColor={stops[1]} />
              <stop offset="100%" stopColor={stops[4]} />
            </linearGradient>
          </defs>
          <g
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="square"
            strokeLinejoin="miter"
          >
            {/* N */}
            <path d="M2 19.5V2.5L17.5 19.5V2.5" />
            {/* O */}
            <rect x="28" y="2.5" width="18" height="17" rx="6" />
            {/* V */}
            <path d="M55.5 2.5L64.5 19.5L73.5 2.5" />
            {/* R */}
            <path d="M110 19.5V2.5H119.5C123.5 2.5 125.5 4.6 125.5 7.4C125.5 10.2 123.5 12.2 119.5 12.2H110M119 12.2L126 19.5" />
            {/* A (second apex Λ) */}
            <path d="M135 19.5L144 2.5L153 19.5" />
            {/* V */}
            <path d="M161 2.5L170 19.5L179 2.5" />
          </g>
          {/* Illuminated center apex Λ */}
          <path
            d="M81.5 19.5L90.5 2.5L99.5 19.5"
            stroke={`url(#${gradId}-w)`}
            strokeWidth="2.75"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      )}
    </Link>
  );
}
