import { Link } from 'react-router-dom';
import { company, isDemo } from '../../data/company';
import { varieties } from '../../data/varieties';
import { asset } from '../../lib/asset';
import { IArrowUpRight, IChat, IPhone, IArrow } from '../ui/Icons';

const formatPhone = (p: string) => p.replace(/^(\+7)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 ($2) $3-$4-$5');

export function ContactLinks() {
  const c = company.contacts;
  const phones = [c.phone, ...c.additionalPhones].filter((p): p is string => Boolean(p));
  return (
    <ul className="contact-links">
      {phones.map((p) => <li key={p}><a href={`tel:${p}`}>{formatPhone(p)}</a></li>)}
      {c.messengers.telegram && <li><a href={c.messengers.telegram} target="_blank" rel="noopener noreferrer">Группа в Telegram</a></li>}
      {phones.length === 0 && !c.messengers.telegram && <li>{isDemo ? 'Контакты отключены в демонстрационной версии.' : 'Контактные данные пока не опубликованы.'}</li>}
    </ul>
  );
}

export function Contacts() {
  const c = company.contacts;
  const phones = [c.phone, ...c.additionalPhones].filter((p): p is string => Boolean(p));
  return (
    <section id="contacts" className="section section--mist contacts" aria-labelledby="contacts-title">
      <div className="wrap contacts__grid">
        <div className="contacts__info">
          <div className="contacts__intro">
            <p className="label label--rule">Связаться с нами</p>
            <h2 id="contacts-title" className="h1">Контакты<br/><em>и заказы.</em></h2>
            <p className="lead">Обсудим подходящие сорта, наличие, стоимость и удобное время самовывоза.</p>
          </div>

          <ul className="contacts__channels" aria-label="Способы связи">
            {phones.map(p => <li key={p}>
              <a className="contacts__channel contacts__channel--phone" href={`tel:${p}`}>
                <span className="contacts__channelIcon"><IPhone size={26}/></span>
                <span className="contacts__channelText"><span className="contacts__channelLabel">Позвонить</span><strong>{formatPhone(p)}</strong></span>
                <IArrowUpRight size={23} className="contacts__channelArrow"/>
              </a>
            </li>)}
            {c.messengers.telegram && <li>
              <a className="contacts__channel" href={c.messengers.telegram} target="_blank" rel="noopener noreferrer">
                <span className="contacts__channelIcon"><IChat size={26}/></span>
                <span className="contacts__channelText"><span className="contacts__channelLabel">Перейти в группу Telegram</span><strong>@{c.messengers.telegram.split('/').filter(Boolean).at(-1)}</strong></span>
                <IArrowUpRight size={23} className="contacts__channelArrow"/>
              </a>
            </li>}
            {phones.length === 0 && !c.messengers.telegram && <li>{isDemo ? 'Контакты отключены в демонстрационной версии.' : 'Контактные данные пока не опубликованы.'}</li>}
          </ul>

          <dl className="contacts__facts" aria-label="Условия заказа">
            <div><dt>Минимальный заказ</dt><dd>{company.facts.minimumOrder}</dd></div>
            <div><dt>Получение</dt><dd>{company.facts.deliveryMethods}</dd><p>Адрес и время уточняйте при заказе.</p></div>
          </dl>
        </div>

        <div className="contacts__visual">
          <img className="contacts__photo" src={asset('/story/contact-bouquet.webp')} alt="Иллюстрация букета розовых и белых тюльпанов" loading="lazy" decoding="async" width="1122" height="1402"/>
          <span className="contacts__photoNote">Иллюстрация</span>
          <div className="contacts__catalog">
            <div>
              <p className="contacts__season">Сезон 2026–2027</p>
              <h3 className="h3">{varieties.length} сортов тюльпанов</h3>
              <p>Выберите свою цветовую палитру</p>
            </div>
            <Link to="/catalog" className="contacts__catalogLink" aria-label="Посмотреть каталог"><IArrow size={23}/></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
