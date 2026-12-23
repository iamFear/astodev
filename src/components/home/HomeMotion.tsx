'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const clips = {
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
  top: 'inset(0 0 100% 0)',
  bottom: 'inset(100% 0 0 0)',
};

export default function HomeMotion() {
  // El relleno de cada fila entra y sale por el lado del cursor.
  useEffect(() => {
    const rows = [...document.querySelectorAll<HTMLElement>('[data-row]')];
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const row = event.currentTarget as HTMLElement;
      const fill = row.firstElementChild as HTMLElement;
      const box = row.getBoundingClientRect();
      const distances = {
        left: event.clientX - box.left,
        right: box.right - event.clientX,
        top: event.clientY - box.top,
        bottom: box.bottom - event.clientY,
      };
      const side = (Object.keys(distances) as (keyof typeof distances)[]).sort((a, b) => distances[a] - distances[b])[0];
      if (event.type === 'pointerenter') {
        fill.style.transition = 'none';
        fill.style.clipPath = clips[side];
        void fill.offsetWidth;
        fill.style.transition = '';
        fill.style.clipPath = 'inset(0)';
      } else {
        fill.style.clipPath = clips[side];
      }
    };
    const reset = (event: Event) => (event.currentTarget as HTMLElement).firstElementChild?.removeAttribute('style');
    rows.forEach((row) => {
      row.addEventListener('pointerenter', onPointer);
      row.addEventListener('pointerleave', onPointer);
      row.addEventListener('focus', reset);
    });
    return () => {
      rows.forEach((row) => {
        row.removeEventListener('pointerenter', onPointer);
        row.removeEventListener('pointerleave', onPointer);
        row.removeEventListener('focus', reset);
      });
    };
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const stairs = document.querySelector('[data-stairs]');
      if (stairs) {
        gsap.fromTo(
          stairs.children,
          { yPercent: 75 },
          { yPercent: 0, ease: 'none', stagger: 0.03, scrollTrigger: { trigger: stairs, start: 'clamp(top bottom)', end: 'clamp(top 35%)', scrub: true } },
        );
      }

      const list = document.querySelector<HTMLElement>('[data-projects]');
      const items = [...document.querySelectorAll<HTMLElement>('[data-project]')];
      list?.setAttribute('data-dim', '');
      items.forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          end: 'bottom 38%',
          onToggle: (self) => {
            if (!self.isActive) return;
            items.forEach((other) => other.toggleAttribute('data-current', other === item));
          },
        });
      });
      items[0]?.setAttribute('data-current', '');

      const lit = document.querySelector('[data-lit]');
      if (lit) {
        gsap.fromTo(
          lit.children,
          { opacity: 0.42 },
          { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: lit, start: 'clamp(top 90%)', end: 'clamp(top 45%)', scrub: true } },
        );
      }

      return () => {
        list?.removeAttribute('data-dim');
        items.forEach((item) => item.removeAttribute('data-current'));
      };
    });
  });

  return null;
}
