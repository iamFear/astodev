// Dibujo de módulos en canvas, compartido por la portada y las cabeceras.
export interface Module {
  x: number;
  y: number;
  w: number;
  h: number;
  c: number;
}

export const COLORS = ['#8B1EFF', '#7DFF3A'];

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Curva de la marca, cubic-bezier(0.16, 1, 0.3, 1), sin depender de GSAP.
export function brandEase(progress: number): number {
  if (progress <= 0) return 0;
  if (progress >= 1) return 1;
  const curve = (t: number, a: number, b: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 20; i += 1) {
    const middle = (low + high) / 2;
    if (curve(middle, 0.16, 0.3) < progress) low = middle;
    else high = middle;
  }
  return curve(low, 1, 1);
}

interface Paint {
  width: number;
  height: number;
  dpr: number;
  atRest: boolean;
  // Cuánto se encoge cada módulo (0 a 1), por ejemplo cerca del cursor.
  shrink?: Float32Array;
}

export function paint(context: CanvasRenderingContext2D, modules: Module[], { width, height, dpr, atRest, shrink }: Paint) {
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, width, height);
  for (let color = 0; color < 2; color += 1) {
    context.fillStyle = COLORS[color];
    context.beginPath();
    for (let i = 0; i < modules.length; i += 1) {
      const module = modules[i];
      if (module.c !== color) continue;
      if (module.x > width || module.y > height || module.x + module.w < 0 || module.y + module.h < 0) continue;
      const k = shrink ? shrink[i] : 0;
      if (k > 0.004) {
        const w = module.w * (1 - 0.7 * k);
        const h = module.h * (1 - 0.7 * k);
        context.rect(module.x + (module.w - w) / 2, module.y + (module.h - h) / 2, w, h);
      } else if (atRest) {
        // En reposo se ajusta a píxeles del dispositivo: bordes nítidos.
        const left = Math.round(module.x * dpr) / dpr;
        const top = Math.round(module.y * dpr) / dpr;
        context.rect(left, top, Math.round((module.x + module.w) * dpr) / dpr - left, Math.round((module.y + module.h) * dpr) / dpr - top);
      } else {
        context.rect(module.x, module.y, module.w, module.h);
      }
    }
    context.fill();
  }
}
