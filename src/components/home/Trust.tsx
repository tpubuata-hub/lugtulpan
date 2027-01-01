import {asset} from '../../lib/asset';

/** Advantages that follow from buying directly from a grower — no invented stats or testimonials. */
const POINTS = [
  { t: 'Одно звено в цепочке', d: 'Цветы приходят прямо от производителя. Меньше передач из рук в руки — меньше времени без воды и меньше повреждений.' },
  { t: 'Вы говорите с теми, кто выращивает', d: 'Вопросы о стадии бутона, длине стебля или сроках решает команда в теплице, а не перекупщик.' },
  { t: 'Ассортимент планируется заранее', d: 'Расскажите о своих предпочтениях, сортах и цветовой палитре — поможем выбрать подходящие сорта и желаемый объём заранее.' },
  { t: 'Стабильность от партии к партии', d: 'Один производитель и один стандарт качества. Цветы в следующей поставке такие же, как в предыдущей.' },
];

export function Trust() {
  return (
    <section className="section section--mist trust trust--light" aria-labelledby="trust-title">
      <div className="wrap trust__grid trust__grid--text">
        <div>

          <p className="label label--rule" data-reveal>Почему напрямую</p>
          <h2 id="trust-title" className="h1" data-reveal>Прямо от <em>производителя</em></h2>
          <ul className="trust__list">
            {POINTS.map((p, i) => (
              <li key={p.t} data-reveal data-delay={String(i * 0.06)}>
                <h3 className="h3">{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="portrait" data-reveal="fade"><img src={asset("/img/g/packaging-1280.webp")} loading="lazy" alt="Разноцветные тюльпаны в теплице"/></figure>
      </div>
    </section>
  );
}
