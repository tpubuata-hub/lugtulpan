import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavorites';
import { varieties } from '../../data/varieties';
import { IClose, IArrow } from '../ui/Icons';
import { VarietyMedia } from './VarietyMedia';
import { COLOR_SWATCH } from '../../data/types';
import { plural } from '../../lib/plural';

const SORT: [string, string, string] = ['сорт', 'сорта', 'сортов'];

export function FavoritesDrawer() {
  const fav = useFavorites();
  const nav = useNavigate();
  const panel = useRef<HTMLDivElement>(null);
  const items = fav.ids.map((s) => varieties.find((v) => v.slug === s)).filter(Boolean) as typeof varieties;

  useEffect(() => {
    if (!fav.open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.querySelector<HTMLElement>('button')?.focus();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fav.setOpen(false);
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a,button,input');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = ''; prev?.focus?.(); };
  }, [fav.open]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = () => { fav.setOpen(false); nav('/#contacts'); };

  return (
    <>
      <div className={`drawer-scrim ${fav.open ? 'is-open' : ''}`} hidden={!fav.open} onClick={() => fav.setOpen(false)} />
      <div ref={panel} className={`drawer ${fav.open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="fav-title" aria-hidden={!fav.open} inert={!fav.open}>
        <div className="drawer__head">
          <div>
            <h2 id="fav-title" className="h3">Ваша подборка</h2>
            <p className="label">{items.length} {plural(items.length, SORT)}</p>
          </div>
          <button type="button" className="icon-btn" onClick={() => fav.setOpen(false)} aria-label="Закрыть избранное"><IClose /></button>
        </div>
        <div className="drawer__body">
          {items.length === 0 ? (
            <div className="drawer__empty">
              <p>Отмечайте сорта сердечком в каталоге, чтобы вернуться к ним позже.</p>
              <Link to="/catalog" className="btn btn--ghost" onClick={() => fav.setOpen(false)}>Открыть каталог <IArrow className="arrow" /></Link>
            </div>
          ) : (
            <ul>
              {items.map((v) => (
                <li key={v.slug} className="drawer__item">
                  <div className="drawer__thumb"><VarietyMedia v={v} sizes="64px" /></div>
                  <div>
                    <Link to={`/catalog/${v.slug}`} onClick={() => fav.setOpen(false)} className="h3" style={{ fontSize: '1.15rem', textDecoration: 'none' }}>{v.name}</Link>
                    <p className="label" style={{ marginTop: 4 }}>{COLOR_SWATCH[v.colorFamily].label} · {v.type ?? '—'}</p>
                  </div>
                  <button type="button" className="icon-btn" onClick={() => fav.remove(v.slug)} aria-label={`Убрать ${v.name}`}><IClose size={18} /></button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="drawer__foot">
            <button type="button" className="btn btn--accent btn--block" onClick={go}>Обсудить заказ <IArrow className="arrow" /></button>
            <button type="button" className="btn btn--ghost btn--block" onClick={fav.clear}>Очистить подборку</button>
          </div>
        )}
      </div>
    </>
  );
}
