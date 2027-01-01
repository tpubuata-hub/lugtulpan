import { lazy, Suspense, useRef, useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { varieties } from '../data/varieties';
import { AVAILABILITY_LABEL, COLOR_SWATCH } from '../data/types';
import { VarietyCard, Swatch, pad } from '../components/catalog/VarietyCard';
import { VarietyMedia } from '../components/catalog/VarietyMedia';
import { Photo, varietyImages } from '../components/ui/Photo';
import { IArrow, ICube, IImage, IHeart, IChevronLeft, IChevronRight } from '../components/ui/Icons';
import { useFavorites } from '../hooks/useFavorites';
import { useReveals } from '../hooks/useMotion';
import { useMeta } from '../hooks/useMeta';
import NotFound from './NotFound';

const Tulip3DViewer = lazy(() => import('../components/catalog/Tulip3DViewer'));

export default function VarietyPage() {
  const { slug } = useParams();
  const idx = varieties.findIndex((v) => v.slug === slug);
  const v = varieties[idx];
  const fav = useFavorites();
  const [mode, setMode] = useState<'photos' | '3d'>('photos');
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useReveals(root, [slug]);
  useMeta(v ? `Тюльпан ${v.name}${v.type ? ` (${v.type})` : ''} — Луганский тюльпан` : 'Сорт не найден — Луганский тюльпан', v?.description ?? undefined);
  useEffect(() => { setMode('photos'); setActive(0); }, [slug]);

  // JSON-LD for the variety
  useEffect(() => {
    if (!v) return;
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.text = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: `Тюльпан «${v.name}»`, category: v.type ?? 'Тюльпан', color: v.color ?? undefined, description: v.description ?? undefined, brand: { '@type': 'Brand', name: 'Луганский тюльпан' } });
    document.head.appendChild(s);
    return () => s.remove();
  }, [v]);

  if (!v) return <NotFound />;
  const imgs = varietyImages(v.slug);
  const prev = varieties[(idx - 1 + varieties.length) % varieties.length];
  const next = varieties[(idx + 1) % varieties.length];
  const related = varieties.filter((x) => x.slug !== v.slug && (x.type === v.type || x.colorFamily === v.colorFamily)).slice(0, 4);
  const saved = fav.has(v.slug);
  const hasArt = Boolean(v.illustration);
  const mediaCount = imgs.length + Number(hasArt);
  const selected = Math.min(active, Math.max(mediaCount - 1, 0));
  const photoIndex = selected - Number(hasArt);
  const photo = imgs[photoIndex];
  const credit = photo?.credit;

  return (
    <div ref={root} className="vpage">
      <div className="wrap">
        <nav className="crumbs" aria-label="Навигационная цепочка">
          <Link to="/catalog">Каталог</Link><span aria-hidden="true">/</span><span aria-current="page">{v.name}</span>
        </nav>
      </div>
      <article className="wrap vpage__grid">
        <div className="vpage__media">
          {v.model3D && (
            <div className="modeswitch" role="tablist" aria-label="Режим просмотра">
              <button role="tab" type="button" aria-selected={mode === 'photos'} className={mode === 'photos' ? 'is-on' : ''} onClick={() => setMode('photos')}><IImage size={18} /> Фото</button>
              <button role="tab" type="button" aria-selected={mode === '3d'} className={mode === '3d' ? 'is-on' : ''} onClick={() => setMode('3d')}><ICube size={18} /> 3D-просмотр</button>
            </div>
          )}
          {mode === '3d' && v.model3D ? (
            <Suspense fallback={<div className="v3d v3d--loading"><span className="label">Загружаем 3D-просмотр…</span></div>}>
              <Tulip3DViewer modelUrl={v.model3D} name={v.name} />
            </Suspense>
          ) : (
            <>
              <figure className="vpage__main frame">
                {photo ? (
                  <Photo key={photo.base} img={photo} alt={`Тюльпан «${v.name}» — справочное фото ${photoIndex + 1}`} sizes="(min-width: 1024px) 55vw, 100vw" priority />
                ) : (
                  <VarietyMedia v={v} priority />
                )}
              </figure>
              {mediaCount > 1 && (
                <ul className="vpage__thumbs" aria-label="Иллюстрация и справочные фотографии">
                  {hasArt && (
                    <li>
                      <button type="button" className={selected === 0 ? 'is-on' : ''} aria-pressed={selected === 0} aria-label="Показать иллюстрацию" onClick={() => setActive(0)}>
                        <VarietyMedia v={v} sizes="120px" />
                        <span className="vpage__thumb-label">Иллюстрация</span>
                      </button>
                    </li>
                  )}
                  {imgs.map((im, i) => {
                    const n = i + Number(hasArt);
                    return (
                      <li key={im.base}>
                        <button type="button" className={n === selected ? 'is-on' : ''} aria-pressed={n === selected} aria-label={`Показать справочное фото ${i + 1}`} onClick={() => setActive(n)}>
                          <Photo img={im} alt="" sizes="120px" />
                          <span className="vpage__thumb-label">Фото {i + 1}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
              <p className="vpage__credit">
                {credit?.author ? (
                  <>Фото: {credit.author} · {credit.licenseUrl ? <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license">{credit.license}</a> : credit.license}{credit.source && <> · <a href={credit.source} target="_blank" rel="noopener noreferrer">источник</a></>}</>
                ) : !photo ? v.illustration ? 'Иллюстрация окраски и формы (создана ИИ). Реальный цветок может отличаться.' : 'Схематичная иллюстрация. Реальный цветок может отличаться.' : null}
              </p>
            </>
          )}
        </div>

        <div className="vpage__info">
          <p className="label">№ {pad(v.no)}{v.model3D ? ' · Есть 3D-модель' : ''}</p>
          <h1 className="h1 vpage__name" data-reveal>{v.name}</h1>
          <span className={`avail avail--${v.availability}`}>{AVAILABILITY_LABEL[v.availability]}</span>
          <div className="vpage__desc" data-reveal>
            {v.description && <p>{v.description}</p>}{v.note && <p>{v.note}</p>}
          </div>
          <dl className="spec" data-reveal>
            <div><dt>Цвет</dt><dd><Swatch family={v.colorFamily} size={14} /> {v.color ?? 'Уточняется'}</dd></div>
            <div><dt>Цветовая группа</dt><dd>{COLOR_SWATCH[v.colorFamily].label}</dd></div>
            <div><dt>Тип цветка</dt><dd>{v.type ?? 'Уточняется'}</dd></div>
            <div><dt>Сезон</dt><dd>2026–2027</dd></div>
            <div><dt>Минимальный заказ</dt><dd>100 тюльпанов</dd></div>
          </dl>
          <div className="vpage__actions">
            <Link to="/#contacts" className="btn btn--accent">Уточнить наличие <IArrow className="arrow" /></Link>
            <button type="button" className={`btn btn--ghost ${saved ? 'is-saved' : ''}`} aria-pressed={saved} onClick={() => fav.toggle(v.slug)}>
              <IHeart filled={saved} /> {saved ? 'В избранном' : 'В избранное'}
            </button>
          </div>
          {v.photoPage && <p className="vpage__source"><a href={v.photoPage} target="_blank" rel="noopener noreferrer">Посмотреть справочное фото ↗</a></p>}
          {v.factSource && <p className="vpage__source">Справочные данные: <a href={v.factSource} target="_blank" rel="noopener noreferrer">источник</a>.</p>}
          <nav className="vpage__pn" aria-label="Другие сорта">
            <Link to={`/catalog/${prev.slug}`}><IChevronLeft size={18} /> <span><small>Предыдущий</small>{prev.name}</span></Link>
            <Link to={`/catalog/${next.slug}`} className="is-next"><span><small>Следующий</small>{next.name}</span> <IChevronRight size={18} /></Link>
          </nav>
        </div>
      </article>

      {related.length > 0 && (
        <section className="wrap section--tight vpage__related" aria-labelledby="rel-title">
          <h2 id="rel-title" className="h2">Похожие сорта</h2>
          <div className="catalog__grid catalog__grid--4" data-stagger>
            {related.map((r) => <div key={r.slug}><VarietyCard v={r} /></div>)}
          </div>
        </section>
      )}
    </div>
  );
}
