import { asset } from '../../lib/asset';
import type { Variety } from '../../data/types';
import { Photo, varietyImages } from '../ui/Photo';
import { VarietyArt } from './VarietyArt';
import { artFor } from '../../data/varieties';

/** Primary catalogue image: consistent, labelled colour/form illustration, with photo fallback. */
export function VarietyMedia({ v, index = 0, sizes, priority, credit }: { v: Variety; index?: number; sizes?: string; priority?: boolean; credit?: boolean }) {
  if (v.illustration) return <img src={asset(v.illustration)} alt={`Иллюстрация окраски сорта ${v.name}`} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
  const imgs = varietyImages(v.slug);
  const img = imgs[index];
  if (img) return <Photo img={img} alt={`Тюльпан «${v.name}»${v.type ? ` — ${v.type}` : ''}`} sizes={sizes} priority={priority} credit={credit} />;
  return <VarietyArt spec={artFor(v)} type={v.type} name={v.name} />;
}
