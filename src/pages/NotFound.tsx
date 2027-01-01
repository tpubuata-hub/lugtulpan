import { Link } from 'react-router-dom';
import { LogoMark } from '../components/brand/Logo';
import { useMeta } from '../hooks/useMeta';

export default function NotFound() {
  useMeta('Страница не найдена — Луганский тюльпан');
  return (
    <section className="wrap notfound">
      <LogoMark size={64} />
      <h1 className="h1">Эта грядка пуста.</h1>
      <p className="lead">Страницы, которую вы ищете, нет или она переехала.</p>
      <div className="notfound__actions">
        <Link to="/" className="btn">На главную</Link>
        <Link to="/catalog" className="link">Открыть каталог</Link>
      </div>
    </section>
  );
}
