import { useId } from 'react';

/**
 * Lugansky Tulip mark — a tulip bud drawn as a pointed greenhouse gable.
 * The knocked-out lines are the glazing bars: a central mullion, two arched
 * ribs (which also read as petal seams) and a single purlin.
 * Uses currentColor so it works on light and dark backgrounds.
 */
export function LogoMark({ size = 32, title, bars = 1.7 }: { size?: number; title?: string; bars?: number }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size * (40 / 56)} height={size} viewBox="0 0 40 56" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="56">
          <rect width="40" height="56" fill="#fff" />
          <g fill="none" stroke="#000" strokeWidth={bars} strokeLinecap="round">
            <path d="M20 5V44" />
            <path d="M20 5C13.6 13.5 12.6 26 15 43" />
            <path d="M20 5C26.4 13.5 27.4 26 25 43" />
            <path d="M6 25.5H34" />
          </g>
        </mask>
      </defs>
      <path mask={`url(#m${id})`} fill="currentColor" d="M20 1.5C28.8 8.6 33.4 18.8 32.4 29.6 31.6 38.2 26.8 43.6 20 43.6S8.4 38.2 7.6 29.6C6.6 18.8 11.2 8.6 20 1.5Z" />
      <path d="M20 43.6V54" stroke="currentColor" strokeWidth="1.7" fill="none" />
      <path d="M20 52.4C22.6 48.2 26.6 46.4 31.6 46.2 29.4 50.4 25.2 52.6 20 52.9Z" fill="currentColor" />
      <path d="M9 54.6H31" stroke="currentColor" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

export function Logo({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <LogoMark size={compact ? 30 : 36} />
      <span className="logo__type">
        <span className="logo__name">Луганский тюльпан</span>
        {!compact && <span className="logo__sub">Тепличные тюльпаны</span>}
      </span>
    </span>
  );
}
