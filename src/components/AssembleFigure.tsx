'use client';

// La figura se arma al cargar o al entrar en pantalla; el SVG quieto es la base sin JS o sin movimiento.
import { useEffect, useRef, type ReactNode } from 'react';
import { figureCells, type FigureName } from '../lib/figures';
import { brandEase, clamp, mix, paint, type Module } from '../lib/moduleCanvas';

interface Props {
  name: FigureName;
  className?: string;
  children: ReactNode;
  // Se arma al entrar en pantalla y solo fuera de la escena de escritorio.
  onView?: boolean;
  // Mismo número de módulos que el SVG.
  limit?: number;
}

const DURATION = 1100;
const STACKED = '(max-width: 899px), (max-height: 619px)';

export default function AssembleFigure({ name, className, children, onView = false, limit = 300 }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = host.current;
    const canvas = box?.querySelector('canvas');
    if (!box) return undefined;
    const context = canvas?.getContext('2d');
    const still = () => box.setAttribute('data-done', '');
    const stacked = window.matchMedia(STACKED);
    if (!canvas || !context || !box.offsetWidth || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      still();
      return undefined;
    }
    // Lo que ya está a la vista (o más arriba) no se oculta para volver a armarlo.
    if (onView && (!stacked.matches || box.getBoundingClientRect().top < window.innerHeight)) {
      still();
      return undefined;
    }

    let frame = 0;
    let observer: IntersectionObserver | undefined;

    const assemble = () => {
      const side = box.offsetWidth;
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const offset = (width - side) / 2;

      let seed = 11;
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      // Mismas medidas que el SVG para que el relevo no se note.
      const targets: Module[] = figureCells(name, limit).map((cell) => ({
        x: offset + (cell.x * side) / 100,
        y: offset + (cell.y * side) / 100,
        w: (cell.w * 0.86 * side) / 100,
        h: (cell.h * 0.86 * side) / 100,
        c: cell.c,
      }));
      const starts = targets.map((target) => ({
        x: random() * (width - target.w),
        y: random() * (height - target.h),
        w: target.w * 0.5,
        h: target.h * 0.5,
        c: target.c,
        delay: random() * 0.25,
      }));
      const modules = targets.map((target) => ({ ...target }));

      let first: number | undefined;
      const step = (now: number) => {
        first ??= now;
        const t = (now - first) / DURATION;
        for (let i = 0; i < modules.length; i += 1) {
          const k = brandEase(clamp((t - starts[i].delay) / 0.75));
          modules[i].x = mix(starts[i].x, targets[i].x, k);
          modules[i].y = mix(starts[i].y, targets[i].y, k);
          modules[i].w = mix(starts[i].w, targets[i].w, k);
          modules[i].h = mix(starts[i].h, targets[i].h, k);
        }
        paint(context, modules, { width, height, dpr, atRest: t >= 1 });
        box.setAttribute('data-running', '');
        box.removeAttribute('data-wait');
        if (t < 1) frame = window.requestAnimationFrame(step);
        else still();
      };
      frame = window.requestAnimationFrame(step);
    };

    // Al pasar a la escena de escritorio, el lienzo compartido toma el relevo.
    const settle = () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      box.removeAttribute('data-wait');
      box.removeAttribute('data-running');
      still();
    };

    if (onView) stacked.addEventListener('change', settle);
    // En escritorio las cabeceras se arman de inmediato; en pantallas angostas, al verse.
    if (onView || window.matchMedia('(max-width: 999px)').matches) {
      box.setAttribute('data-wait', '');
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio < 0.34) return;
          observer?.disconnect();
          assemble();
        },
        { threshold: 0.35 },
      );
      observer.observe(box);
    } else {
      assemble();
    }

    return () => {
      stacked.removeEventListener('change', settle);
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      box.removeAttribute('data-wait');
      box.removeAttribute('data-running');
      box.removeAttribute('data-done');
    };
  }, [name, onView, limit]);

  return (
    <div ref={host} className={className} aria-hidden="true">
      {children}
      <canvas />
    </div>
  );
}
