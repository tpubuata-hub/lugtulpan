import { Link } from 'react-router-dom';
import { varieties } from '../../data/varieties';
import { COLOR_SWATCH, type ColorFamily } from '../../data/types';
import { VarietyCard } from '../catalog/VarietyCard';
import { IArrow } from '../ui/Icons';

export function CatalogPreview() {
  const featured = varieties.filter((v) => v.featured).slice(0, 5);
  const families = [...new Set(varieties.map((v) => v.colorFamily))].filter((f) => f !== 'unconfirmed') as ColorFamily[];
  return (
    <section id="collection" className="section cprev" aria-labelledby="cprev-title">
      <div className="wrap">
        <div className="cprev__head">
          <div>
            <p className="label label--rule" data-reveal>Каталог · {varieties.length} сортов</p>
            <h2 id="cprev-title" className="h1" data-reveal>Найдите <em>свой</em> сорт.</h2>
          </div>
          <div className="cprev__swatches" data-reveal>
            <p className="label">Выбор по цвету</p>
            <ul>
              {families.map((f) => (
                <li key={f}>
                  <Link to={`/catalog?color=${f}`} className="swatch-link" aria-label={`Тюльпаны: ${COLOR_SWATCH[f].label.toLowerCase()}`} title={COLOR_SWATCH[f].label}>
                    <span className="swatch" style={{ background: COLOR_SWATCH[f].swatch }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="cprev__grid">
          {featured.map((v, i) => (
            <div key={v.slug} className={`cprev__cell cprev__cell--${i}`}>
              <VarietyCard v={v} sizes={i === 0 ? '(min-width: 1024px) 40vw, 90vw' : '(min-width: 1024px) 25vw, 70vw'} />
            </div>
          ))}
        </div>
        <div className="cprev__foot" data-reveal>
          <Link to="/catalog" className="btn">Весь каталог <IArrow className="arrow" /></Link>
        </div>
      </div>
    </section>
  );
}
