import { manifest } from '../components/ui/Photo';
import { varieties } from '../data/varieties';
import { useMeta } from '../hooks/useMeta';

export default function Gallery() {
  useMeta('Источники изображений — Луганский тюльпан', 'Авторы и лицензии фотографий сортов.');
  return (
    <div className="gallery legal-page wrap" id="credits">
      <h1 className="h1">Источники изображений</h1>
      <p>Каталог содержит иллюстрации и лицензированные справочные фотографии сортов, а не фотографии фактических партий производителя.</p>
      <h2 className="h3">Обложка и фотоповествование</h2>
      <p>Букеты на обложке и в разделе контактов созданы с помощью ИИ. Фоновые фотографии иллюстрируют тему и не показывают хозяйство производителя. Декоративные снимки по <a href="https://www.pexels.com/license/" rel="noreferrer" target="_blank">лицензии Pexels</a></p>
      <ul className="credits__list"><li><a href="https://www.pexels.com/photo/15003094/" target="_blank" rel="noreferrer">Natalie Bond</a></li><li><a href="https://www.pexels.com/photo/20514828/" target="_blank" rel="noreferrer">Emilia Ilieș</a></li><li><a href="https://www.pexels.com/photo/37450372/" target="_blank" rel="noreferrer">Iuliia Pilipeichenko</a></li><li><a href="https://www.pexels.com/photo/35666825/" target="_blank" rel="noreferrer">Irene Ästhetik</a></li><li><a href="https://www.pexels.com/photo/7118702/" target="_blank" rel="noreferrer">Anca</a></li><li><a href="https://www.pexels.com/photo/36106438/" target="_blank" rel="noreferrer">Dmitry Kharitonov</a></li><li><a href="https://www.pexels.com/photo/1321006/" target="_blank" rel="noreferrer">Julia Zolotova</a></li><li><a href="https://www.pexels.com/photo/6931633/" target="_blank" rel="noreferrer">MARIANNE RIXHON</a></li><li><a href="https://www.pexels.com/photo/36998694/" target="_blank" rel="noreferrer">Jeffry Surianto</a></li><li><a href="https://www.pexels.com/photo/11673727/" target="_blank" rel="noreferrer">Nata Mountian</a></li><li><a href="https://www.pexels.com/photo/16572535/" target="_blank" rel="noreferrer">Lisa from Pexels</a></li><li><a href="https://www.pexels.com/photo/15914335/" target="_blank" rel="noreferrer">Anna Zviahina</a></li><li><a href="https://www.pexels.com/photo/15886557/" target="_blank" rel="noreferrer">Viktoria Vlasova</a></li><li><a href="https://www.pexels.com/photo/12281435/" target="_blank" rel="noreferrer">Ekaterina</a></li></ul>
      <h2 className="h3">Сорта сезона 2026–2027</h2>
      <p>Все 29 основных изображений каталога — фотореалистичные иллюстрации, созданные с помощью ИИ по справочным описаниям. Проверенные фотографии с открытыми лицензиями доступны дополнительно в карточках сортов. Фотографии с открытыми лицензиями приведены с авторством; для сайта они приведены к меньшему размеру, конвертированы и могут кадрироваться в карточках. Проверенные фото сортов доступны на страницах поставщиков, к которым приведены ссылки. Иллюстрации не гарантируют точную окраску или внешний вид конкретной партии.</p>
      <ul className="credits__list">{varieties.map(v => v.photoPage && <li key={v.slug}>{v.name} · <a href={v.photoPage} target="_blank" rel="noopener noreferrer">Справочное фото</a></li>)}</ul>
      <ul className="credits__list">
        {varieties.flatMap((v) => (manifest.varieties[v.slug] ?? []).map((im, i) => (
          <li key={im.base}>{v.name}{i ? ` (${i + 1})` : ''} · <a href={im.credit?.source} target="_blank" rel="noopener noreferrer">{im.credit?.author}</a> · {im.credit?.licenseUrl ? <a href={im.credit.licenseUrl} target="_blank" rel="noopener noreferrer license">{im.credit?.license}</a> : im.credit?.license}</li>
        )))}
      </ul>
    </div>
  );
}
