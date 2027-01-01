import { Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavorites';
import { IHeart, IArrowUpRight } from '../ui/Icons';

export function MobileActionBar() {
  const fav = useFavorites();
  const { pathname } = useLocation();
  return (
    <nav className="mbar" aria-label="Быстрые действия">
      <Link className="mbar__item" to="/catalog" aria-current={pathname === '/catalog' ? 'page' : undefined}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          {[2, 11].flatMap(x => [2, 11].map(y => <rect key={x * 100 + y} x={x} y={y} width="7" height="7" rx="1.5" />))}
        </svg>
        <span>Каталог</span>
      </Link>
      <button type="button" className="mbar__item" onClick={() => fav.setOpen(true)} aria-haspopup="dialog" aria-label={`Избранное: ${fav.ids.length}`}>
        <span className="mbar__icon"><IHeart filled={fav.ids.length > 0} />{fav.ids.length > 0 && <span className="badge">{fav.ids.length}</span>}</span>
        <span>Избранное</span>
      </button>
      <Link className="mbar__cta" to="/#contacts">Обсудить заказ <IArrowUpRight size={16} /></Link>
    </nav>
  );
}
