import {asset} from '../../lib/asset';
export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about__grid about__grid--text">
        <figure data-reveal="fade" className="portrait"><img loading="lazy" src={asset("/story/37450372.jpg")} alt="Охапка нежно-розовых тюльпанов" /></figure>
        <div className="about__head">
          <p className="label label--rule" data-reveal>О нас</p>
          <h2 id="about-title" className="h1" data-reveal>Каждый цветок<br /><em>как для себя</em></h2>
        </div>
        <div className="about__text">
          <p className="about__lede" data-reveal>«Луганский тюльпан» — прежде всего производитель. Каждый цветок выращен в собственной теплице: наша команда сажает, выращивает, собирает и упаковывает цветы под собственным контролем.</p>
          <p data-reveal>Мы сочетаем выращивание с контролем климата и терпеливую ручную работу, без которой тюльпанам по-прежнему не обойтись. Так сохраняется стабильность каждого урожая.</p>
          <p data-reveal>Для цветочных магазинов и оптовых покупателей это значит: поставщик, с которым можно связаться напрямую, ассортимент, спланированный вместе с вами, и цветы, которые попадают из теплицы к вам без лишних посредников.</p>
        </div>
      </div>
    </section>
  );
}
