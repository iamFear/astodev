'use client';

// La figura de la cabecera se arma al cargar; el SVG quieto es la base sin JS o sin movimiento.
import { useEffect, useRef, type ReactNode } from 'react';
import { figureCells, type FigureName } from '../lib/figures';
import { brandEase, clamp, mix, paint, type Module } from '../lib/moduleCanvas';

interface Props {
  name: FigureName;
  className?: string;
  children: ReactNode;
}

const DURATION = 1100;

export default function AssembleFigure({ name, className, children }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = host.current;
    const canvas = box?.querySelector('canvas');
    const context = canvas?.getContext('2d');
    if (!box || !canvas || !context) return undefined;
    if (!box.offsetWidth || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      box.setAttribute('data-done', '');
      return undefined;
    }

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
    const targets: Module[] = figureCells(name, 300).map((cell) => ({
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

    let frame = 0;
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
      if (t < 1) frame = window.requestAnimationFrame(step);
      else box.setAttribute('data-done', '');
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [name]);

  return (
    <div ref={host} className={className} aria-hidden="true">
      {children}
      <canvas />
    </div>
  );
}
