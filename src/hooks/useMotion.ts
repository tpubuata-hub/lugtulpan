import { useLayoutEffect, useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isDesktop = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 900px) and (hover: hover)').matches;

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** Runs a GSAP setup scoped to a ref; cleans up automatically (gsap.context). */
export function useGsap(scope: RefObject<HTMLElement | null>, setup: (ctx: { reduced: boolean; desktop: boolean }) => void, deps: unknown[] = []) {
  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => setup({ reduced, desktop: isDesktop() }), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Standard scroll reveals for any [data-reveal] element inside scope.
 * data-reveal="up" | "fade" | "mask" | "line" ; data-delay="0.1"
 */
export function useReveals(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGsap(scope, ({ reduced, desktop }) => {
    const els = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    if (reduced) { gsap.set(els, { opacity: 1, clearProps: 'transform,clipPath' }); return; }
    els.forEach((el) => {
      const kind = el.dataset.reveal || 'up';
      const delay = parseFloat(el.dataset.delay || '0');
      const st = { trigger: el, start: 'top 88%', once: true };
      if (kind === 'mask') {
        gsap.fromTo(el, { opacity: 1, clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: desktop ? 1.4 : 1, ease: 'expo.out', delay, scrollTrigger: st });
        const img = el.querySelector('img');
        if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: desktop ? 1.8 : 1.2, ease: 'expo.out', delay, scrollTrigger: st });
      } else if (kind === 'line') {
        gsap.fromTo(el, { opacity: 1, scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'expo.inOut', delay, scrollTrigger: st });
      } else if (kind === 'fade') {
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'power2.out', delay, scrollTrigger: st });
      } else {
        gsap.fromTo(el, { opacity: 0, y: desktop ? 40 : 22 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', delay, scrollTrigger: st });
      }
    });
    // staggered groups
    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
      const kids = Array.from(group.children) as HTMLElement[];
      gsap.fromTo(kids, { opacity: 0, y: desktop ? 36 : 18 }, {
        opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: desktop ? 0.08 : 0.05,
        scrollTrigger: { trigger: group, start: 'top 88%', once: true },
      });
    });
  }, deps);
}
