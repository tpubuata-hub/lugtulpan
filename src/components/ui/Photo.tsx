import type { CSSProperties } from 'react';
import images from '../../data/images.json';
import { asset } from '../../lib/asset';

export interface ImageEntry {
  base: string;
  w: number;
  h: number;
  widths: number[];
  webpOnly?: boolean;
  lqip: string;
  alt?: string;
  credit?: { author?: string; license?: string; licenseUrl?: string; source?: string };
}

type Manifest = { varieties: Record<string, ImageEntry[]>; greenhouse: Record<string, ImageEntry> };
export const manifest = images as unknown as Manifest;
export const gh = (role: string): ImageEntry | undefined => manifest.greenhouse[role];
export const varietyImages = (slug: string): ImageEntry[] => manifest.varieties[slug] ?? [];

const srcset = (img: ImageEntry, ext: 'avif' | 'webp') => img.widths.map((w) => `${asset(img.base)}-${w}.${ext} ${w}w`).join(', ');

interface PhotoProps {
  img?: ImageEntry;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  credit?: boolean;
}

/** Responsive <picture> with AVIF/WebP, intrinsic size and a blurred placeholder. */
export function Photo({ img, alt, sizes = '100vw', priority = false, className = '', style, credit = false }: PhotoProps) {
  if (!img) return <div className={`photo-missing ${className}`} style={style} role="img" aria-label={alt} />;
  const mid = img.widths[Math.min(1, img.widths.length - 1)];
  return (
    <>
      <picture>
        {!img.webpOnly && <source type="image/avif" srcSet={srcset(img, 'avif')} sizes={sizes} />}
        <source type="image/webp" srcSet={srcset(img, 'webp')} sizes={sizes} />
        <img
          src={`${asset(img.base)}-${mid}.webp`}
          alt={alt}
          width={img.w}
          height={img.h}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          className={className}
          style={{ backgroundImage: `url(${img.lqip})`, backgroundSize: 'cover', backgroundPosition: 'center', ...style }}
        />
      </picture>
      {credit && img.credit?.author && (
        <span className="frame__credit">
          Фото: {img.credit.author} · {img.credit.license}
        </span>
      )}
    </>
  );
}
