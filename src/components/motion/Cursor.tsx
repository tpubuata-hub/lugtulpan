import { useEffect, useRef } from 'react';
import { gsap } from '../../hooks/useMotion';

/** Small raspberry dot that grows into a "View" disc over [data-cursor="view"] elements. Fine pointers only. */
export function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = el.current;
    if (!fine || reduced || !c) return;
    const xTo = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3.out' });
    const label = c.querySelector('.cursor__label') as HTMLElement;
    const move = (e: PointerEvent) => {
      c.classList.add('is-on');
      xTo(e.clientX); yTo(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]');
      c.classList.toggle('is-view', !!t);
      if (t) label.textContent = t.dataset.cursor === 'view' ? 'Смотреть' : t.dataset.cursor || '';
    };
    const leave = () => c.classList.remove('is-on');
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <div ref={el} className="cursor" aria-hidden="true"><span className="cursor__label" /></div>;
}
