import { useRef } from 'react';
import { IFresh, IQuality, IGreenhouse, IPartner } from '../ui/Icons';
import {asset} from '../../lib/asset';
import { useGsap, gsap, prefersReducedMotion } from '../../hooks/useMotion';

const ITEMS = [
  { icon: IFresh, title: '100% свежесть продукции', text: 'В отличие от крупных производителей, мы можем перенести сроки уборки цветов максимально близко к праздничным дням. Храним цветы «на луковице» в оптимальных условиях: цветок практически не теряет тургор листа. Упругий, хрустящий лист — лучшее доказательство свежести.' },
  { icon: IQuality, title: 'Контроль качества', text: 'Контроль осуществляется на всех стадиях: от калибровки посадочного материала до выбраковки цветов, не соответствующих стандартам качества, при упаковке урожая на хранение.' },
  { icon: IGreenhouse, title: 'Собственное производство', text: 'Мы продаём то, что выращиваем сами. Никакой перепродажи и безымянного импорта: вы точно знаете, откуда ваши цветы. Местный цветок имеет преимущество по стойкости в вазе перед привозным.' },
  { icon: IPartner, title: 'Выгодные условия сотрудничества', text: 'Качество цветка и ответственность перед покупателем — наше кредо. Предлагаем ранний предзаказ интересующих вас сортов и объёмов, даже если сортов нет в нашей сортовой карте, а также гибкую систему скидок. Заменим цветы ненадлежащего качества, если они обнаружатся в заказе, либо вернём их стоимость, если замена уже не актуальна.' },
];

const shots = [
  ['closeup','hero','Тюльпаны в утреннем свете'],
  ['bunches','cultivation','Красные тюльпаны после срезки'],
  ['rows','greenhouse-wide','Ряды цветущих тюльпанов'],
  ['gallery-2','harvest','Розовые тюльпаны в ящике'],
];
export function Benefits() {
  const root = useRef<HTMLElement>(null);
  useGsap(root,({reduced})=>{
    if (reduced) return;
    gsap.utils.toArray<HTMLElement>('.story-photo').forEach(el=>{
      gsap.from(el,{xPercent:22,opacity:0,duration:1.15,ease:'power3.out',
        scrollTrigger:{trigger:el,start:'top 92%',once:true}});
    });
  });
  const visit = (i:number) => {
    const target = root.current?.querySelectorAll<HTMLElement>('.story-part')[i];
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'center',behavior:prefersReducedMotion()?'instant':'smooth'});
  };
  return <section className="flower-story" ref={root} aria-label="Как мы работаем">
    <div className="wrap">
      <h2 className="display" data-reveal>Современные технологии.<br/><em>Традиционный подход.</em><br/>Стабильное качество.</h2>
    </div>
    {ITEMS.map(({title,text,icon:Icon},i)=>{
      const [photo,background,alt] = shots[i];
      return <article className="story-part" key={title} tabIndex={-1} aria-labelledby={'chapter-'+i}>
        <img className="story-landscape" loading="lazy" src={asset('/img/g/'+background+'-1920.webp')} alt=""/>
        <div className="wrap story-grid">
          <div data-reveal>
            <Icon className="benefit__icon"/>
            <h3 id={'chapter-'+i}>{title}</h3>
            <p>{text}</p>
          </div>
          <div className="story-photo">
            <figure className="portrait"><img loading="lazy" src={asset('/img/g/'+photo+'-1280.webp')} alt={alt}/></figure>
            <nav aria-label={'Разделы · '+title}>{ITEMS.map((item,n)=>
              <button key={n} aria-current={n===i?'step':undefined} aria-label={item.title} onClick={()=>visit(n)}>0{n+1}</button>
            )}</nav>
          </div>
        </div>
      </article>
    })}
  </section>;
}
