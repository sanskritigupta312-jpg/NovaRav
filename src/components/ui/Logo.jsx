import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';

// Bespoke architectural vector monogram + geometric wide-tracked wordmark
// (no boxy container, crisp at every Retina scale, native bronze-gold in light
// mode and luminous champagne-gold in dark mode).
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
  const gradId = `novarav-mark-${uid}`;

  const markSize =
    size === 'sm' ? 'h-[24px] w-[30px]' : size === 'lg' ? 'h-[34px] w-[42px]' : 'h-[28px] w-[35px]';
  const wordSize =
    size === 'sm'
      ? 'h-[17px] w-auto sm:h-[19px]'
      : size === 'lg'
        ? 'h-[26px] w-auto'
        : 'h-[18px] w-auto sm:h-[20px] lg:h-[21px]';
  const wordColor = invert ? 'text-[#FFFFFF]' : 'text-[#000000] dark:text-[#FFFFFF]';

  const gStart = isDark ? '#F3DFA0' : '#5A3D02';
  const gMid = isDark ? '#C9A227' : '#3E2800';
  const gEnd = isDark ? '#8B6F1F' : '#1E1300';

  return (
    <Link
      to="/"
      className={`group inline-flex shrink-0 items-center gap-2.5 sm:gap-3 ${className}`}
      aria-label="Novarav — home"
    >
      {showMark && (
        <svg
          viewBox="0 0 44 36"
          fill="none"
          aria-hidden="true"
          className={`${markSize} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={gStart} />
              <stop offset="52%" stopColor={gMid} />
              <stop offset="100%" stopColor={gEnd} />
            </linearGradient>
          </defs>
          {/* Twin-ribbon architectural N monogram */}
          <path
            d="M4 32 C4 16, 4.5 9, 8.5 5.5 C11.5 3, 14.5 5.5, 19.5 13 L30.5 29 C33 32.5, 36.5 32.5, 38 29 C39.5 25.5, 40 16, 40 4"
            stroke={`url(#${gradId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 32 C9 20, 9.5 13.5, 12.2 11 C14.2 9.2, 16 11, 20.5 17.5 L29.5 30.5 C31.5 33.2, 34 33, 35.2 30.5 C36.2 28, 36.5 18, 36.5 8"
            stroke={`url(#${gradId})`}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          />
          {/* Subtle fine side pillar accents */}
          <path
            d="M4 32 L4 34 M40 2 L40 4"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="22" cy="18" r="1.4" fill={gStart} opacity="0.85" />
        </svg>
      )}

      {showWordmark && (
        <svg
          viewBox="0 0 182 22"
          fill="none"
          aria-hidden="true"
          className={`${wordSize} shrink-0 ${wordColor}`}
        >
          <g
            stroke="currentColor"
            strokeWidth="2.85"
            strokeLinecap="square"
            strokeLinejoin="miter"
          >
            {/* N */}
            <path d="M2 19.5V2.5L17.5 19.5V2.5" />
            {/* O */}
            <rect x="28" y="2.5" width="18" height="17" rx="6" />
            {/* V */}
            <path d="M55.5 2.5L64.5 19.5L73.5 2.5" />
            {/* A (architectural apex Λ) */}
            <path d="M81.5 19.5L90.5 2.5L99.5 19.5" />
            {/* R */}
            <path d="M110 19.5V2.5H119.5C123.5 2.5 125.5 4.6 125.5 7.4C125.5 10.2 123.5 12.2 119.5 12.2H110M119 12.2L126 19.5" />
            {/* A (architectural apex Λ) */}
            <path d="M135 19.5L144 2.5L153 19.5" />
            {/* V */}
            <path d="M161 2.5L170 19.5L179 2.5" />
          </g>
        </svg>
      )}
    </Link>
  );
}
