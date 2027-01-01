import {asset} from '../lib/asset';
import { useRef } from 'react';
import { ContactLinks } from '../components/home/Contacts';
import '../styles/cooperation.css';
import { IFresh, IQuality, IGreenhouse, IPartner } from '../components/ui/Icons';
import { useReveals } from '../hooks/useMotion';
import { useMeta } from '../hooks/useMeta';

const TERMS = [
  { icon: IGreenhouse, t: 'Напрямую из теплицы', d: 'Мы сами выращиваем и срезаем тюльпаны. Вы покупаете цветы у производителя.' },
  { icon: IFresh, t: 'От 100 тюльпанов', d: 'Выберите сорта в каталоге. Уточните наличие и цену по телефону или в группе Telegram.' },
  { icon: IQuality, t: 'Проверка качества', d: 'Перед выдачей мы сортируем цветы и проверяем каждую партию.' },
  { icon: IPartner, t: 'Только самовывоз', d: 'Заранее согласуйте с нами адрес и время, когда вам удобно забрать цветы. Доставки нет.' },
];

export default function Partnership() {
  useMeta('Сотрудничество | Луганский тюльпан', 'Тюльпаны оптом от 100 штук. Самовывоз. Уточните наличие и цены по телефону или в группе Telegram.');
  const root = useRef<HTMLDivElement>(null);
  useReveals(root);
  return (
    <div ref={root} className="pship">
      <section className="pship__hero"><div className="pship__hero-img frame"><img src={asset("/img/g/gallery-2-1280.webp")} alt="Розовые тюльпаны в ящике"/></div>
        <div className="wrap pship__hero-body">
          <p className="label label--rule">Оптовое сотрудничество</p>
          <h1 className="h1">Станьте <em>нашим партнёром.</em></h1>
          <p className="lead">Оптовые заказы от 100 тюльпанов. Только самовывоз. Обсудите сорта, цену и дату по телефону или в группе Telegram.</p>
          <ContactLinks />
        </div>
      </section>

      <section className="section wrap" aria-labelledby="terms-title">
        <h2 id="terms-title" className="h2" data-reveal>Как мы работаем</h2>
        <ul className="pship__terms" data-stagger>
          {TERMS.map(({ icon: I, t, d }) => (
            <li key={t}><I className="benefit__icon" /><h3 className="h3">{t}</h3><p>{d}</p></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
