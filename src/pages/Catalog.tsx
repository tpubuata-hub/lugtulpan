import { useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { varieties } from '../data/varieties';
import { AVAILABILITY_LABEL, COLOR_SWATCH, type Availability, type ColorFamily } from '../data/types';
import { VarietyCard } from '../components/catalog/VarietyCard';
import { VarietyMedia } from '../components/catalog/VarietyMedia';
import { ISearch, IFilter, IClose } from '../components/ui/Icons';
import { varietyImages } from '../components/ui/Photo';
import { useMeta } from '../hooks/useMeta';
import { plural } from '../lib/plural';

const FAMILIES = (Object.keys(COLOR_SWATCH) as ColorFamily[]).filter((f) => varieties.some((v) => v.colorFamily === f));
const TYPES = [...new Set(varieties.map((v) => v.type).filter(Boolean))].sort() as string[];
const AVAIL = (Object.keys(AVAILABILITY_LABEL) as Availability[]).filter((a) => varieties.some((v) => v.availability === a));

const collections = [
  { id: '', label: 'Все сорта', image: '' },
  { id: 'featured', label: 'Подборка', image: varieties.find(v=>v.featured)?.slug ?? '' },
  { id: 'pastel', label: 'Пастельные', image: 'bolroyal-pink' },
  { id: 'bold', label: 'Яркие', image: 'strong-gold' },
  { id: 'bicolor', label: 'Двухцветные', image: 'roman-empire' },
];
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replaceAll('ё', 'е').replace(/[^a-zа-я0-9]/g, '');

const listParam = (sp: URLSearchParams, k: string) => (sp.get(k) ? sp.get(k)!.split(',').filter(Boolean) : []);

export default function Catalog() {
  useMeta('Каталог сортов — Луганский тюльпан', `${varieties.length} ${plural(varieties.length, ['сорт', 'сорта', 'сортов'])} тюльпанов с фильтром по цвету, типу цветка и наличию. Добавляйте сорта в избранное и запрашивайте оптовые цены.`);
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') ?? '';
  const colors = listParam(sp, 'color') as ColorFamily[];
  const types = listParam(sp, 'type');
  const avail = listParam(sp, 'avail') as Availability[];
  const collection = collections.find((c) => c.id === sp.get('collection'))?.id ?? '';
  const sort = sp.get('sort') ?? '';
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  const showResults = () => {
    if (toolbar.current && toolbar.current.getBoundingClientRect().top < 0)
      toolbar.current.scrollIntoView({ block: 'start' });
  };

  // React Router applies URL updates in a transition; keep the latest params in a ref
  // so quick successive changes (type, then tap a swatch) never read stale values.
  const latest = useRef(sp);
  useEffect(() => { latest.current = sp; }, [sp]);
  const commit = (mutate: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(latest.current);
    mutate(next);
    latest.current = next;
    setSp(next, { replace: true, preventScrollReset: true });
  };
  const update = (k: string, vals: string[] | string) => {
    const v = Array.isArray(vals) ? vals.join(',') : vals;
    commit((n) => { if (v) n.set(k, v); else n.delete(k); });
  };
  const toggleIn = (k: string, _list: string[], val: string) =>
    commit((n) => {
      const cur = listParam(n, k);
      const out = cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val];
      if (out.length) n.set(k, out.join(',')); else n.delete(k);
    });
  const clearAll = () => commit((n) => { [...n.keys()].forEach((k) => n.delete(k)); });

  const results = useMemo(() => {
    const needle = normalize(q);
    const matches = varieties.filter((v) =>
      (collection === 'featured' ? v.featured :
       collection === 'pastel' ? ['cream','white','pink','apricot'].includes(v.colorFamily) :
       collection === 'bold' ? ['red','orange','yellow','bicolor','purple'].includes(v.colorFamily) :
       collection === 'bicolor' ? v.colorFamily === 'bicolor' : true) &&
      (!needle || [v.name, ...(v.aliases ?? []), v.type, COLOR_SWATCH[v.colorFamily].label, v.color].some((t) => normalize(t || '').includes(needle))) &&
      (!colors.length || colors.includes(v.colorFamily)) &&
      (!types.length || (v.type && types.includes(v.type))) &&
      (!avail.length || avail.includes(v.availability)));
    if (sort === 'az') return matches.sort((a,b) => a.name.localeCompare(b.name, 'en'));
    if (sort === 'za') return matches.sort((a,b) => b.name.localeCompare(a.name, 'en'));
    return matches.sort((a,b) => Number(!!b.featured) - Number(!!a.featured) ||
      Number(!!varietyImages(b.slug).length) - Number(!!varietyImages(a.slug).length));
  }, [q, colors, types, avail, collection, sort]);

  const selected = [
    ...colors.map((val) => ({ key: 'color', val, label: COLOR_SWATCH[val]?.label ?? val })),
    ...types.map((val) => ({ key: 'type', val, label: val })),
    ...avail.map((val) => ({ key: 'avail', val, label: AVAILABILITY_LABEL[val] ?? val })),
  ];
  const activeCount = selected.length;

  const counts = (pred: (v: (typeof varieties)[number]) => boolean) => varieties.filter(pred).length;

  const filterGroups = (
    <>
      <fieldset className="fgroup">
        <legend className="label">Тип цветка</legend>
        <div className="fgroup__chips">
          {TYPES.map((t) => (
            <button key={t} type="button" className={`chip ${types.includes(t) ? 'is-on' : ''}`} aria-pressed={types.includes(t)} onClick={() => toggleIn('type', types, t)}>
              {t} <span className="chip__n">{counts((v) => v.type === t)}</span>
            </button>
          ))}
        </div>
      </fieldset>
      {AVAIL.length > 1 && <fieldset className="fgroup">
        <legend className="label">Наличие</legend>
        <div className="fgroup__chips">
          {AVAIL.map((a) => (
            <button key={a} type="button" className={`chip ${avail.includes(a) ? 'is-on' : ''}`} aria-pressed={avail.includes(a)} onClick={() => toggleIn('avail', avail, a)}>
              {AVAILABILITY_LABEL[a]} <span className="chip__n">{counts((v) => v.availability === a)}</span>
            </button>
          ))}
        </div>
      </fieldset>}
    </>
  );

  return (
    <div className="catalog">
      <header className="catalog__hero wrap">
        <h1 className="h1">Каталог <em>сортов</em></h1>
        <p className="catalog__season">Сезон 2026–2027 · оптом от 100 тюльпанов</p>
      </header>
      <div className="wrap atlas-tabs" role="group" aria-label="Подборки сортов">
        {collections.map(({id, label, image}) => (
          <button key={id} type="button" aria-pressed={collection === id}
            onClick={() => id ? update('collection', collection === id ? '' : id) : clearAll()}>
            {image ? <VarietyMedia v={varieties.find(v => v.slug === image) ?? varieties[0]} sizes="40px" /> : <span className="atlas-all" aria-hidden="true"><i/><i/><i/><i/></span>}
            {label}
          </button>
        ))}
      </div>
      <div ref={toolbar} className="atlas-anchor" />
      <div className="filters" role="search">
        <div className="wrap filters__bar">
          <div className="search">
            <ISearch size={20} />
            <input ref={input} type="search" aria-label="Поиск по названию, типу или цвету" placeholder="Найти сорт" value={q}
              onChange={(e) => { update('q', e.target.value); showResults(); }} enterKeyHint="search" />
            {q && <button type="button" className="search__clear" onClick={() => { update('q', ''); input.current?.focus(); showResults(); }} aria-label="Очистить поиск"><IClose size={16} /></button>}
          </div>
          <div className="swatches" role="group" aria-label="Фильтр по цвету">
            {FAMILIES.filter(f => f !== 'unconfirmed').map((f) => (
              <button key={f} type="button" className={`swatch-btn ${colors.includes(f) ? 'is-on' : ''}`} aria-pressed={colors.includes(f)}
                onClick={() => { toggleIn('color', colors, f); showResults(); }} aria-label={COLOR_SWATCH[f].label} title={COLOR_SWATCH[f].label}>
                <span className="swatch" style={{ background: COLOR_SWATCH[f].swatch }} aria-hidden="true" />
              </button>
            ))}
          </div>
          <button type="button" className="btn btn--ghost filters__open" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">
            <IFilter /> Фильтры{activeCount ? ` · ${activeCount}` : ''}
          </button>
        </div>
      </div>
      <div className="wrap catalog__status">
        <p role="status"><strong>{results.length}</strong> из {varieties.length} сортов</p>
        <select aria-label="Сортировка" value={sort} onChange={(e) => update('sort', e.target.value)}>
          <option value="">Рекомендуемые</option>
          <option value="az">По названию A–Z</option>
          <option value="za">По названию Z–A</option>
        </select>
      </div>
      {(activeCount > 0 || q || collection) && <div className="wrap atlas-active">
        {selected.map(({key, val, label}) => <button type="button" key={key+val} className="chip" aria-label={`Убрать фильтр «${label}»`} onClick={() => toggleIn(key, [], val)}>{label} <IClose size={15}/></button>)}
        <button type="button" className="link" onClick={clearAll}>Сбросить фильтры</button>
      </div>}

      <div className="wrap">
        {results.length ? (
          <div className="catalog__grid catalog__grid--4">
            {results.map((v, i) => <div key={v.slug} className="catalog__cell"><VarietyCard v={v} sizes="(min-width: 1440px) 320px, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw" priority={i < 4} /></div>)}
          </div>
        ) : (
          <div className="catalog__empty">
            <p className="h2">Под эти фильтры не подходит ни один сорт.</p>
            <p className="lead">Уберите один из фильтров или поищите другое название. Или спросите нас — ассортимент меняется от сезона к сезону.</p>
            <div className="catalog__empty-actions">
              <button type="button" className="btn" onClick={clearAll}>Показать все сорта</button>
              <Link to="/#contacts" className="link">Уточнить наличие</Link>
            </div>
          </div>
        )}
      </div>

      <dialog ref={dialog} className="fsheet" aria-labelledby="fsheet-title" onClose={showResults}>
          <div className="fsheet__scrim" onClick={() => dialog.current?.close()} />
          <div className="fsheet__panel">
            <div className="fsheet__head">
              <h2 id="fsheet-title" className="h3">Фильтры</h2>
              <button type="button" className="icon-btn" onClick={() => dialog.current?.close()} aria-label="Закрыть фильтры"><IClose /></button>
            </div>
            <div className="fsheet__body">
              <fieldset className="fgroup">
                <legend className="label">Цвет</legend>
                <div className="fgroup__chips">
                  {FAMILIES.map((f) => (
                    <button key={f} type="button" className={`chip ${colors.includes(f) ? 'is-on' : ''}`} aria-pressed={colors.includes(f)} onClick={() => toggleIn('color', colors, f)}>
                      <span className="swatch" style={{ background: COLOR_SWATCH[f].swatch }} aria-hidden="true" /> {COLOR_SWATCH[f].label}
                    </button>
                  ))}
                </div>
              </fieldset>
              {filterGroups}
            </div>
            <div className="fsheet__foot">
              <button type="button" className="btn btn--ghost" onClick={clearAll}>Сбросить</button>
              <button type="button" className="btn" onClick={() => dialog.current?.close()}>Показать {results.length} {plural(results.length, ['сорт', 'сорта', 'сортов'])}</button>
            </div>
          </div>
      </dialog>
    </div>
  );
}
