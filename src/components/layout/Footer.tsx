import { Link } from 'react-router-dom';
import { Logo } from '../brand/Logo';
import { company } from '../../data/company';
import { NAV } from './Header';
import { ContactLinks } from '../home/Contacts';
import { CookieSettingsButton } from '../legal/CookieBanner';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand"><Link to="/" aria-label="На главную" className="header__logo"><Logo /></Link><p className="footer__statement">{company.statement}</p></div>
          <div>
            <h3 className="label">Навигация</h3>
            <ul className="footer__list">
              <li><Link to="/">Главная</Link></li>
              {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="label">Опт</h3>
            <ul className="footer__list">
              <li><Link to="/partnership">Сотрудничество</Link></li>
              <li><Link to="/#contacts">Обсудить заказ</Link></li>
            </ul>
          </div>
          <div><h3 className="label">Контакты</h3><ContactLinks /></div>
        </div>
        <nav className="footer__policies" aria-label="Документы сайта">
          <Link to="/privacy">Политика конфиденциальности</Link>
          <Link to="/data-protection">Обработка и защита данных</Link>
          <Link to="/cookies">Политика cookie</Link>
          <Link to="/terms">Условия сотрудничества</Link>
          <CookieSettingsButton />
        </nav>
        <div className="footer__legal">
          <span>© {new Date().getFullYear()} {company.name}</span>
          <Link to="/gallery#credits">Авторы и лицензии изображений</Link>
        </div>
      </div>
    </footer>
  );
}
