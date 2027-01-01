import { Link } from 'react-router-dom';
import type { Variety } from '../../data/types';
import { AVAILABILITY_LABEL, COLOR_SWATCH } from '../../data/types';
import { useFavorites } from '../../hooks/useFavorites';
import { IHeart, IArrow, ICube } from '../ui/Icons';
import { varietyImages } from '../ui/Photo';
import { VarietyMedia } from './VarietyMedia';

export const pad = (n: number) => String(n).padStart(2, '0');

export function Swatch({ family, size = 12 }: { family: Variety['colorFamily']; size?: number }) {
  return <span className="swatch" style={{ width: size, height: size, background: COLOR_SWATCH[family].swatch }} aria-hidden="true" />;
}

export function VarietyCard({ v, sizes = '(min-width: 1024px) 30vw, (min-width: 768px) 32vw, 48vw', priority = false }: { v: Variety; sizes?: string; priority?: boolean }) {
  const fav = useFavorites();
  const saved = fav.has(v.slug);
  return (
    <article className="vcard">
      <div className="vcard__media" data-cursor="view">
        <VarietyMedia v={v} sizes={sizes} priority={priority} />
        {(v.illustration || !varietyImages(v.slug).length) && <span className="vcard__tag vcard__tag--art">{v.colorFamily === "unconfirmed" ? "Сорт уточняется" : "Иллюстрация"}</span>}
        {v.model3D && <span className="vcard__tag"><ICube size={14} /> 3D</span>}
      </div>
      <button
        type="button"
        className={`vcard__fav ${saved ? 'is-on' : ''}`}
        aria-pressed={saved}
        aria-label={saved ? `Убрать ${v.name} из избранного` : `Добавить ${v.name} в избранное`}
        onClick={() => fav.toggle(v.slug)}
      >
        <IHeart size={20} filled={saved} />
      </button>
      <div className="vcard__body">
        <span className="vcard__no">№ {pad(v.no)}</span>
        <h3 className="vcard__name">
          <Link to={`/catalog/${v.slug}`} className="vcard__link">{v.name}</Link>
        </h3>
        <dl className="vcard__meta">
          <div><dt className="sr-only">Цвет</dt><dd><Swatch family={v.colorFamily} />{COLOR_SWATCH[v.colorFamily].label}</dd></div>
          <div><dt className="sr-only">Тип цветка</dt><dd>{v.type ?? 'Тип уточняется'}</dd></div>
        </dl>
        <div className="vcard__more">
          <span className={`avail avail--${v.availability}`}>{AVAILABILITY_LABEL[v.availability]}</span>
          <span className="vcard__cta" aria-hidden="true">Подробнее <IArrow size={16} /></span>
        </div>
      </div>
    </article>
  );
}
