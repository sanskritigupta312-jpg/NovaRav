import { Link } from 'react-router-dom';
import logoMarkSrc from '../../assets/images/logo-mark.png';

export default function Logo({ className = '', showWordmark = true, size = 'md' }) {
  const badgeSize = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="Novarav — home">
      <span
        className={`flex ${badgeSize} shrink-0 items-center justify-center rounded-xl bg-ink ring-1 ring-gold-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:ring-gold-500/60`}
      >
        <img
          src={logoMarkSrc}
          alt=""
          width="44"
          height="44"
          className="h-[82%] w-[82%] object-contain"
        />
      </span>
      {showWordmark && (
        <span className={`font-display ${textSize} leading-none tracking-tight text-charcoal dark:text-ivory`}>
          Nova<span className="italic text-gold-500">rav</span>
        </span>
      )}
    </Link>
  );
}
