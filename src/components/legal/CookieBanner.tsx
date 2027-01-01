import { Link } from 'react-router-dom';
import { useConsent } from '../../hooks/useConsent';

export function CookieBanner() {
  const c = useConsent();
  if (!c.open) return null;
  return (
    <aside className="cookie-banner" aria-labelledby="cookie-title">
      <div>
        <h2 id="cookie-title" className="h3">Сохранить избранное между визитами?</h2>
        <p>Без разрешения подборка доступна до обновления страницы. Запомним ваш выбор на 180 дней. <Link to="/cookies">Подробнее</Link>.</p>
      </div>
      <div className="cookie-banner__actions">
        <button type="button" className="btn btn--ghost" onClick={() => c.choose(false)}>Только необходимое</button>
        <button type="button" className="btn btn--ghost" onClick={() => c.choose(true)}>Разрешить избранное</button>
        {c.choice && <button className="link" type="button" onClick={() => c.setOpen(false)}>Закрыть без изменений</button>}
      </div>
    </aside>
  );
}

export function CookieSettingsButton() {
  const c = useConsent();
  return <button type="button" className="legal-link" onClick={() => c.setOpen(true)}>Настройки cookie</button>;
}
