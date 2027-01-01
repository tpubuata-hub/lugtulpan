import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../../lib/asset';
import { useGsap, gsap } from '../../hooks/useMotion';
import { IArrow, IArrowUpRight } from '../ui/Icons';

const chapters = [
  ['Розовые','pink','Букет розовых тюльпанов'],
  ['Белые','white','Букет белых тюльпанов'],
  ['Красные','red','Букет красных тюльпанов'],
];
export function Hero() {
  const [index, set] = useState(0);
  const root = useRef<HTMLElement>(null);
  const touch = useRef([0,0]);
  const change = (n:number) => set((n+chapters.length)%chapters.length);
  const [title, color, alt] = chapters[index];
  useGsap(root, ({reduced})=>{
    if(reduced) return;
    gsap.to('.cover-art, .cover-copy, .cover-foot', {
      opacity: 0, ease:'sine.inOut',
      scrollTrigger:{trigger:root.current,start:'12% top',end:'88% top',scrub:true}
    });
  });
  return <section className={'cover slide-'+index} ref={root} aria-label="Луганский тюльпан"
    onPointerMove={e=>{
      if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const frame=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--drift-x', ((e.clientX-frame.left)/frame.width-.5)*18+'px');
      e.currentTarget.style.setProperty('--drift-y', ((e.clientY-frame.top)/frame.height-.5)*12+'px');
    }}
    onPointerLeave={e=>{
      e.currentTarget.style.removeProperty('--drift-x');
      e.currentTarget.style.removeProperty('--drift-y');
    }}
    onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{
    const dx=e.changedTouches[0].clientX-touch.current[0];
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.current[1])*1.5) change(index+(dx<0?1:-1));
  }}>
    <div className="cover-art" role="img" aria-label={alt}>
      {chapters.map(([,tone],i)=><img key={tone} className={index===i?'show':''}
        src={asset('/story/'+tone+'.webp')} alt="" fetchPriority={i===0?'high':'low'}/>)}
    </div>
    <div className="wrap cover-in">
      <div className="cover-copy">
        <p className="kicker">Луганск · оптом от 100 тюльпанов</p>
        <h1>Луганский <em>тюльпан</em></h1>
        <Link className="cover-btn" to="/catalog">Смотреть каталог <IArrowUpRight size={22}/></Link>
      </div>
      <div className="cover-foot">
        <Link to="/#about" className="down"><span><IArrow size={19}/></span>О хозяйстве</Link>
        <div className="film">
          <Link to={'/catalog?color='+color} aria-live="polite">{title} <IArrowUpRight size={17}/></Link>
          <button onClick={()=>change(index-1)} aria-label="Предыдущий кадр"><IArrow size={20}/></button>
          <span>0{index+1} <b>/</b> 03</span>
          <button onClick={()=>change(index+1)} aria-label="Следующий кадр"><IArrow size={20}/></button>
        </div>
      </div>
    </div>
  </section>;
}
