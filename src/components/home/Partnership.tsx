import { Link } from 'react-router-dom';
import { IArrow } from '../ui/Icons';

const FOR = ['Цветочные магазины', 'Оптовые покупатели', 'Дистрибьюторы', 'Поставщики рынков', 'Крупные покупатели'];

export function Partnership() {
  return (
    <section className="partner partner--text" aria-labelledby="partner-title">
      <div className="partner__body">
        <p className="label label--rule" data-reveal>Оптовое сотрудничество</p>
        <h2 id="partner-title" className="h1" data-reveal>Станьте <em>нашим партнёром.</em></h2>
        <p className="lead" data-reveal>Работаем с заказами от 100 тюльпанов. Доставки нет. Наличие сортов, цены и время самовывоза уточняйте по телефону или в группе Telegram.</p>
        <ul className="partner__for" data-stagger aria-label="С кем мы работаем">
          {FOR.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <div className="partner__actions" data-reveal>
          <Link to="/#contacts" className="btn btn--accent">Обсудить заказ <IArrow className="arrow" /></Link>
          <Link to="/partnership" className="link">Как устроено сотрудничество</Link>
        </div>
      </div>
    </section>
  );
}
