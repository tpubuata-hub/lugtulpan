import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = ({ size = 20, ...p }: P) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, ...p,
});

export const IArrow = (p: P) => <svg {...base(p)}><path d="M4 12h15M14 6l6 6-6 6" /></svg>;
export const IArrowUpRight = (p: P) => <svg {...base(p)}><path d="M7 17 17 7M8 7h9v9" /></svg>;
export const IClose = (p: P) => <svg {...base(p)}><path d="M5 5l14 14M19 5 5 19" /></svg>;
export const IMenu = (p: P) => <svg {...base(p)}><path d="M3 8h18M3 16h12" /></svg>;
export const ISearch = (p: P) => <svg {...base(p)}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.8-4.8" /></svg>;
export const IFilter = (p: P) => <svg {...base(p)}><path d="M4 6h16M7 12h10M10 18h4" /></svg>;
export const IPhone = (p: P) => <svg {...base(p)}><path d="M5 3.5h3.2l1.6 4.3-2.1 1.4a11 11 0 0 0 7.1 7.1l1.4-2.1 4.3 1.6V19a1.6 1.6 0 0 1-1.7 1.5A16.6 16.6 0 0 1 3.5 5.2 1.6 1.6 0 0 1 5 3.5Z" /></svg>;
export const IChat = (p: P) => <svg {...base(p)}><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 10h8M8 13h5" /></svg>;
export const ICheck = (p: P) => <svg {...base(p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
export const IPlus = (p: P) => <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>;
export const IMinus = (p: P) => <svg {...base(p)}><path d="M5 12h14" /></svg>;
export const IReset = (p: P) => <svg {...base(p)}><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4h4" /></svg>;
export const IExpand = (p: P) => <svg {...base(p)}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>;
export const IShrink = (p: P) => <svg {...base(p)}><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></svg>;
export const IPause = (p: P) => <svg {...base(p)}><path d="M9 6v12M15 6v12" /></svg>;
export const IPlay = (p: P) => <svg {...base(p)}><path d="M8 5.5v13l10-6.5-10-6.5Z" /></svg>;
export const ICube = (p: P) => <svg {...base(p)}><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></svg>;
export const IImage = (p: P) => <svg {...base(p)}><rect x="3.5" y="4.5" width="17" height="15" rx="1" /><path d="m3.5 16 5-5 4 4 2.5-2.5 5.5 5.5" /><circle cx="15.5" cy="9" r="1.5" /></svg>;
export const IChevronLeft = (p: P) => <svg {...base(p)}><path d="M15 5l-7 7 7 7" /></svg>;
export const IChevronRight = (p: P) => <svg {...base(p)}><path d="m9 5 7 7-7 7" /></svg>;

export function IHeart({ filled, ...p }: P & { filled?: boolean }) {
  return <svg {...base(p)} fill={filled ? 'currentColor' : 'none'}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z" /></svg>;
}

/* ---- Benefit icons (48px, hairline, botanical-technical) ---- */
const b = (p: P) => ({ ...base({ size: 48, ...p }), viewBox: '0 0 48 48', strokeWidth: 1.1 });

/** Freshness — a cut stem with a water droplet and time arc */
export const IFresh = (p: P) => (
  <svg {...b(p)}>
    <path d="M24 44V22" /><path d="M24 22c-6-1-9-6-9-12 4 1 7 3 9 6 2-3 5-5 9-6 0 6-3 11-9 12Z" />
    <path d="M24 32c-4 0-7-2-8-5 3 0 6 1 8 3" /><path d="M36 30c0 2.2-1.8 4-4 4s-4-1.8-4-4c0-3 4-7 4-7s4 4 4 7Z" />
    <path d="M8 38a20 20 0 0 1 2-17" strokeDasharray="1 3" />
  </svg>
);
/** Quality control — a loupe over a bud with check grid */
export const IQuality = (p: P) => (
  <svg {...b(p)}>
    <circle cx="20" cy="20" r="12" /><path d="m29 29 12 12" />
    <path d="M20 13c3 2.5 4.5 5.5 4 9-.4 2.6-2 4-4 4s-3.6-1.4-4-4c-.5-3.5 1-6.5 4-9Z" />
    <path d="M20 13v13" /><path d="M8 20h3M29 20h3M20 8v2M20 30v2" />
  </svg>
);
/** Own production — greenhouse gable with rows */
export const IGreenhouse = (p: P) => (
  <svg {...b(p)}>
    <path d="M5 42V22L24 6l19 16v20" /><path d="M5 42h38" /><path d="M24 6v36M14 14.5V42M34 14.5V42" />
    <path d="M5 22h38" /><path d="M9 38h6M19 38h3M27 38h3M33 38h6" />
  </svg>
);
/** Partnership terms — two stems crossing, a handshake of leaves */
export const IPartner = (p: P) => (
  <svg {...b(p)}>
    <path d="M14 44c0-12 4-20 12-26" /><path d="M34 44c0-12-4-20-12-26" />
    <path d="M26 18c-1-5 1-10 6-12 1 5-1 10-6 12Z" /><path d="M22 18c1-5-1-10-6-12-1 5 1 10 6 12Z" />
    <path d="M10 44h28" /><path d="M18 30l4 2 4-2 4 2" />
  </svg>
);
/** Logistics — crate with bunches, cold chain */
export const ITruck = (p: P) => (
  <svg {...b(p)}>
    <path d="M4 14h24v20H4zM28 20h8l7 7v7H28" /><circle cx="12" cy="36" r="3.5" /><circle cx="35" cy="36" r="3.5" />
    <path d="M10 24c1.5-3 4-4.5 6-4.5M14 29c1.5-3 4-4.5 6-4.5M18 24c1.5-3 4-4.5 6-4.5" />
  </svg>
);
/** Direct from grower — arrow from gable to hand */
export const IDirect = (p: P) => (
  <svg {...b(p)}>
    <path d="M4 22 14 13l10 9v12H4z" /><path d="M14 13v21" /><path d="M28 28h14M37 23l5 5-5 5" />
  </svg>
);
