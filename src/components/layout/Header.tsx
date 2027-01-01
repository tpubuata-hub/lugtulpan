import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../brand/Logo';
import { IHeart, IMenu, IClose, IArrowUpRight } from '../ui/Icons';
import { useFavorites } from '../../hooks/useFavorites';

export const NAV = [
  { to: '/#about', label: 'О нас' },
  { to: '/#collection', label: 'Коллекция' },
  { to: '/catalog', label: 'Каталог сортов' },
  { to: '/#contacts', label: 'Контакты' },
];

export function Header() {
  const { pathname, hash, key } = useLocation();
  const [scrolled, setScrolled] = useState(() => window.scrollY > 40);
  const [menu, setMenu] = useState(false);
  const fav = useFavorites();
  const sheet = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { sheet.current?.close(); }, [key]);
  useEffect(() => {
    const wide = matchMedia('(min-width: 1100px)');
    const onChange = () => { if (wide.matches) sheet.current?.close(); };
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  const active = (to: string) => to.startsWith('/#')
    ? (pathname === '/' && hash === to.slice(1) ? 'location' : undefined)
    : (pathname === to ? 'page' : pathname.startsWith(to + '/') ? 'location' : undefined);

  return (
    <header className={pathname === '/' && !scrolled ? 'header header--clear' : 'header header--solid'} data-hero-anim>
      <div className="header__bar wrap">
        <Link to="/" className="header__logo" aria-label="Луганский тюльпан — на главную" data-anim="logo">
          <Logo compact />
        </Link>
        <nav className="header__nav" aria-label="Основная навигация">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} aria-current={active(n.to)} className="header__link" data-anim="nav">{n.label}</Link>
          ))}
        </nav>
        <div className="header__actions">
          <button type="button" className="icon-btn header__fav" onClick={() => fav.setOpen(true)} aria-label={`Избранные сорта: ${fav.ids.length}`} data-anim="nav" aria-haspopup="dialog">
            <IHeart size={21} filled={fav.ids.length > 0} />
            {fav.ids.length > 0 && <span className="badge">{fav.ids.length}</span>}
          </button>
          <Link to="/#contacts" className="btn btn--accent header__cta" data-anim="nav">Обсудить заказ <IArrowUpRight size={17} /></Link>
          <button type="button" className="icon-btn header__burger" aria-expanded={menu} aria-controls="mobile-menu" aria-haspopup="dialog" onClick={() => { sheet.current?.showModal(); setMenu(true); }} aria-label="Открыть меню">
            <IMenu size={26} />
          </button>
        </div>
      </div>
      <dialog id="mobile-menu" ref={sheet} className="menu" aria-label="Меню" onClose={() => setMenu(false)}>
        <div className="menu__head wrap">
          <Logo compact />
          <button className="icon-btn" type="button" aria-label="Закрыть меню" onClick={() => sheet.current?.close()}><IClose size={26} /></button>
        </div>
        <nav className="menu__nav wrap" aria-label="Мобильная навигация">
          {[{ to: '/', label: 'Главная' }, ...NAV, { to: '/partnership', label: 'Сотрудничество' }].map((n) => (
            <Link key={n.to} to={n.to} aria-current={n.to === '/' && hash ? undefined : active(n.to)} onClick={() => sheet.current?.close()}>
              <span>{n.label}</span><IArrowUpRight size={22} />
            </Link>
          ))}
        </nav>
        <div className="menu__foot wrap">
          <Link to="/#contacts" className="btn btn--light btn--block" onClick={() => sheet.current?.close()}>Обсудить заказ <IArrowUpRight /></Link>
        </div>
      </dialog>
    </header>
  );
}
