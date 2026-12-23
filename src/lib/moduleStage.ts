// Un solo canvas: los módulos forman el símbolo, la cámara entra y luego se ordenan en cada paso.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { figureCells, figureOrder, symbolCells, type Cell } from './figures';
import { clamp, mix, paint, type Module } from './moduleCanvas';

interface Options {
  scene: boolean;
  wide: boolean;
}

// Recorrido de la escena en alturas de pantalla.
const ZOOM_END = 0.8;
// La figura empieza a armarse antes de que los cuadrados terminen de salir: no hay pantalla vacía.
const CONVERGE_START = 0.45;
const STEPS_START = 1.2;
const STEP_LENGTH = 0.6;

// Reacción al cursor en la portada.
const POINTER_RADIUS = 130;

// Ordena por franjas para que los módulos vecinos viajen juntos.
const ordered = (cells: Cell[]) =>
  [...cells].sort((a, b) => Math.floor((a.x + a.y * 0.35) / 9) - Math.floor((b.x + b.y * 0.35) / 9) || a.y - b.y || a.x - b.x);

export function mountStage(story: HTMLElement, { scene, wide }: Options) {
  const q = <T extends Element = HTMLElement>(selector: string) => story.querySelector<T & HTMLElement>(selector);
  const canvas = story.querySelector<HTMLCanvasElement>('[data-canvas]');
  const context = canvas?.getContext('2d');
  const stage = q('[data-stage]');
  const symbol = q('[data-symbol]');
  const windowPanel = q('[data-window]');
  const copy = q('[data-copy]');
  const system = q('[data-system]');
  if (!canvas || !context || !stage || !symbol || !windowPanel || !copy || !system) return undefined;

  const steps = [...story.querySelectorAll<HTMLElement>('[data-step]')];
  const buttons = [...story.querySelectorAll<HTMLButtonElement>('[data-goto]')];
  const ease = gsap.parseEase('astodev');
  const symbolUnits = ordered(symbolCells(wide ? [10, 10, 10] : [6, 7, 6]));
  const count = symbolUnits.length;
  const figures = figureOrder.map((name) => ordered(figureCells(name, count)));

  if (scene) story.setAttribute('data-scene', '');

  let width = 0;
  let height = 0;
  let dpr = 1;
  let symbolBox = { x: 0, y: 0, s: 0 };
  let symbolTargets: Module[] = [];
  let figureTargets: Module[][] = [];
  let scatter: Module[] = [];
  const modules: Module[] = Array.from({ length: count }, () => ({ x: 0, y: 0, w: 0, h: 0, c: 0 }));
  let visible = true;
  let atRest = true;
  let activeStep = -1;
  let mode: 'intro' | 'hero' | 'converge' | 'step' = 'hero';
  let tween: gsap.core.Tween | undefined;
  let scrolled = 0;
  let trigger: ScrollTrigger | undefined;
  // Sin escena: cuánto se ha deshecho el símbolo al salir de la portada (0 a 1).
  let exit = 0;

  // Cuánto está encogido cada módulo por la cercanía del cursor.
  const shrink = new Float32Array(count);
  let pointer: { x: number; y: number } | undefined;
  let following = false;

  const draw = () => {
    if (visible) paint(context, modules, { width, height, dpr, atRest, shrink });
  };

  const toModule = (cell: Cell, x: number, y: number, size: number): Module => {
    const unit = size / 100;
    const gap = Math.max(1, Math.min(cell.w * unit * 0.11, 3));
    return { x: x + cell.x * unit, y: y + cell.y * unit, w: cell.w * unit - gap, h: cell.h * unit - gap, c: cell.c };
  };

  const measure = () => {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    // offset* ignora las transformaciones que aplica la propia escena.
    symbolBox = { x: symbol.offsetLeft, y: symbol.offsetTop, s: symbol.offsetWidth };
    symbolTargets = symbolUnits.map((cell) => toModule(cell, symbolBox.x, symbolBox.y, symbolBox.s));

    if (scene) {
      const figure = steps[0].querySelector<HTMLElement>('[data-figure]');
      if (figure) {
        const rect = figure.getBoundingClientRect();
        const left = rect.left - bounds.left;
        const top = rect.top - bounds.top;
        figureTargets = figures.map((cells) =>
          Array.from({ length: count }, (_, i) => toModule(cells[Math.floor((i * cells.length) / count)], left, top, rect.width)),
        );
      }
    }

    // Dispersos sobre una retícula, lejos del titular.
    const pitch = (symbolBox.s / 100) * (wide ? 4.6 : 5.4);
    const fromX = wide ? width * 0.5 : 0;
    const fromY = wide ? 64 : symbolBox.y;
    const slots: [number, number][] = [];
    for (let y = fromY + pitch; y < height; y += pitch) {
      for (let x = fromX; x < width; x += pitch) slots.push([x, y]);
    }
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = slots.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    scatter = symbolTargets.map((target, i) => {
      const [x, y] = slots[i % Math.max(1, slots.length)] ?? [target.x, target.y];
      return { x, y, w: target.w * 0.5, h: target.h * 0.5, c: target.c };
    });
  };

  const assign = (i: number, from: Module, to: Module, t: number) => {
    const module = modules[i];
    module.x = mix(from.x, to.x, t);
    module.y = mix(from.y, to.y, t);
    module.w = mix(from.w, to.w, t);
    module.h = mix(from.h, to.h, t);
    module.c = t > 0.5 ? to.c : from.c;
  };

  // El tamaño se reduce en proporción (no en línea recta) para que no se amontonen bloques grandes.
  const gather = (i: number, from: Module, to: Module, t: number) => {
    const eased = t * t * (3 - 2 * t);
    const w = from.w * (to.w / from.w) ** Math.min(1, eased * 1.6);
    const h = from.h * (to.h / from.h) ** Math.min(1, eased * 1.6);
    const module = modules[i];
    module.x = mix(from.x + from.w / 2, to.x + to.w / 2, eased) - w / 2;
    module.y = mix(from.y + from.h / 2, to.y + to.h / 2, eased) - h / 2;
    module.w = w;
    module.h = h;
    module.c = t > 0.5 ? to.c : from.c;
  };

  // Pone un módulo en su sitio, o camino a dispersarse según la salida.
  const place = (i: number, base: Module) => {
    if (exit > 0) gather(i, base, scatter[i], clamp((exit - (i / count) * 0.25) / 0.75));
    else assign(i, base, base, 1);
  };

  const between = (from: Module, to: Module, t: number): Module => ({
    x: mix(from.x, to.x, t),
    y: mix(from.y, to.y, t),
    w: mix(from.w, to.w, t),
    h: mix(from.h, to.h, t),
    c: to.c,
  });

  // Cámara hacia la intersección.
  const camera = (z: number) => {
    const center = { x: symbolBox.x + symbolBox.s / 2, y: symbolBox.y + symbolBox.s / 2 };
    const limit = (Math.max(width, height) * 1.12) / (symbolBox.s * 0.28);
    const scale = limit ** z;
    const dx = (width / 2 - center.x) * z;
    const dy = (height / 2 - center.y) * z;
    return { center, scale, dx, dy };
  };

  const zoomed = (z: number): Module[] => {
    const { center, scale, dx, dy } = camera(z);
    return symbolTargets.map((target) => ({
      x: center.x + dx + (target.x - center.x) * scale,
      y: center.y + dy + (target.y - center.y) * scale,
      w: target.w * scale,
      h: target.h * scale,
      c: target.c,
    }));
  };

  const setStep = (step: number) => {
    steps.forEach((element, i) => element.toggleAttribute('data-active', i === step));
    buttons.forEach((button, i) => {
      if (i === step) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  };

  const morph = (targets: Module[]) => {
    tween?.kill();
    const from = modules.map((module) => ({ ...module }));
    const clock = { t: 0 };
    const total = 1.15;
    atRest = false;
    tween = gsap.to(clock, {
      t: total,
      duration: total,
      ease: 'none',
      onUpdate: () => {
        for (let i = 0; i < count; i += 1) assign(i, from[i], targets[i], ease(clamp((clock.t - (i / count) * 0.25) / 0.9)));
        draw();
      },
      onComplete: () => {
        atRest = true;
        draw();
      },
    });
  };

  const applyScroll = () => {
    const unit = stage.offsetHeight;
    const s = scrolled / unit;
    const z = clamp(s / ZOOM_END);
    const c = clamp((s - CONVERGE_START) / (STEPS_START - CONVERGE_START));
    if (mode === 'intro' && s < 0.01) return;
    if (scrolled >= 2) calm();

    // Portada: el texto se va, la ventana crece con la cámara.
    const { scale, dx, dy } = camera(z);
    gsap.set(copy, { opacity: 1 - clamp(z * 4.5), x: -z * width * 0.25 });
    copy.style.pointerEvents = z > 0.3 ? 'none' : '';
    gsap.set(windowPanel, { opacity: 1 - clamp(z * 3.2), x: dx, y: dy, scale: Math.min(scale, 3) });
    gsap.set(system, { opacity: clamp((s - 0.5) / 0.4) });
    system.style.pointerEvents = s > 1.05 ? 'auto' : 'none';

    if (s < STEPS_START) {
      tween?.kill();
      activeStep = -1;
      atRest = s === 0;
      mode = c > 0 ? 'converge' : 'hero';
      const from = zoomed(z);
      if (c === 0) {
        for (let i = 0; i < count; i += 1) assign(i, from[i], from[i], 1);
      } else {
        for (let i = 0; i < count; i += 1) gather(i, from[i], figureTargets[0][i], clamp((c - (i / count) * 0.25) / 0.75));
        atRest = c === 1;
      }
      setStep(0);
      draw();
      return;
    }

    const step = Math.min(figures.length - 1, Math.floor((s - STEPS_START) / STEP_LENGTH));
    if (mode === 'step' && step === activeStep) return;
    mode = 'step';
    activeStep = step;
    setStep(step);
    morph(figureTargets[step]);
  };

  const intro = () => {
    mode = 'intro';
    atRest = false;
    const clock = { t: 0 };
    const minX = symbolBox.x + symbolBox.s * 0.1;
    const minY = symbolBox.y + symbolBox.s * 0.1;
    const delays = symbolTargets.map((target) => ((target.x - minX + target.y - minY) / (symbolBox.s * 1.6)) * 0.5);
    tween = gsap.to(clock, {
      t: 1.4,
      duration: 1.4,
      ease: 'none',
      onUpdate: () => {
        for (let i = 0; i < count; i += 1) {
          const t = ease(clamp((clock.t - delays[i]) / 0.9));
          // Si ya se está desplazando, la salida se compone sobre la entrada: sin saltos.
          if (exit > 0) place(i, between(scatter[i], symbolTargets[i], t));
          else assign(i, scatter[i], symbolTargets[i], t);
        }
        draw();
      },
      onComplete: () => {
        mode = 'hero';
        atRest = exit === 0 || exit === 1;
        draw();
      },
    });
    gsap.fromTo(windowPanel, { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, delay: 0.9, ease: 'astodev' });
  };

  const still = () => {
    mode = 'hero';
    atRest = exit === 0 || exit === 1;
    for (let i = 0; i < count; i += 1) place(i, symbolTargets[i]);
    draw();
  };

  const applyExit = (progress: number) => {
    if (progress === exit) return;
    exit = progress;
    calm();
    // Durante la entrada basta con anotar el avance: su siguiente cuadro lo dibuja.
    if (mode !== 'intro') still();
  };

  const redraw = () => {
    tween?.kill();
    calm();
    measure();
    if (scene) {
      mode = 'hero';
      activeStep = -1;
      applyScroll();
      // Tras un cambio de tamaño la figura queda puesta, sin viaje.
      tween?.progress(1);
    } else {
      trigger?.refresh();
      still();
    }
  };

  // Solo en reposo sobre la portada: ni durante la entrada ni con la cámara en marcha.
  const reacts = () => mode === 'hero' && atRest && exit === 0 && scrolled < 2 && window.scrollY < 2;

  // Se acerca a su objetivo con inercia y se apaga cuando ya no hay cambios.
  const follow = (_time: number, delta: number) => {
    const speed = 1 - 0.84 ** (delta / 16.7);
    const active = reacts() ? pointer : undefined;
    let changing = false;
    for (let i = 0; i < count; i += 1) {
      const module = modules[i];
      const near = active ? clamp(1 - Math.hypot(module.x + module.w / 2 - active.x, module.y + module.h / 2 - active.y) / POINTER_RADIUS) : 0;
      const target = near * near * (3 - 2 * near);
      const next = shrink[i] + (target - shrink[i]) * speed;
      if (Math.abs(target - next) > 0.003) changing = true;
      else {
        if (shrink[i] !== target) changing = true;
        shrink[i] = target;
        continue;
      }
      shrink[i] = next;
    }
    if (changing) draw();
    else {
      following = false;
      gsap.ticker.remove(follow);
    }
  };
  const wake = () => {
    if (following) return;
    following = true;
    gsap.ticker.add(follow);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !reacts()) return;
    const bounds = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    wake();
  };
  const onPointerLeave = () => {
    pointer = undefined;
    wake();
  };
  const calm = () => {
    pointer = undefined;
    shrink.fill(0);
  };
  const fine = wide && window.matchMedia('(pointer: fine)').matches;
  if (fine) {
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
  }

  measure();
  story.setAttribute('data-ready', '');
  if (window.scrollY < 10) intro();
  else still();

  if (scene) {
    trigger = ScrollTrigger.create({
      trigger: story,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrolled = self.progress * (self.end - self.start);
        applyScroll();
      },
      onRefresh: (self) => {
        scrolled = self.progress * (self.end - self.start);
        // Durante la entrada solo se actualizan las medidas: el viaje sigue su curso.
        if (mode === 'intro' && scrolled < 10) measure();
        else redraw();
      },
    });
    scrolled = trigger.progress * (trigger.end - trigger.start);
    if (scrolled > 0) applyScroll();
  } else {
    // Empieza con el centro del símbolo al 40 % de la pantalla y termina cuando su base llega al encabezado.
    const top = () => canvas.getBoundingClientRect().top + window.scrollY + symbol.offsetTop;
    const start = () => Math.max(0, top() + symbol.offsetHeight / 2 - window.innerHeight * 0.4);
    const header = document.querySelector<HTMLElement>('header');
    const end = () => Math.max(start() + symbol.offsetHeight * 0.5, top() + symbol.offsetHeight - (header?.offsetHeight ?? 64));
    trigger = ScrollTrigger.create({
      start,
      end,
      onUpdate: (self) => applyExit(self.progress),
      onRefresh: (self) => applyExit(self.progress),
    });
    applyExit(trigger.progress);
  }

  const goTo = (step: number) => {
    const top = story.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + stage.offsetHeight * (STEPS_START + STEP_LENGTH * (step + 0.5)), behavior: 'smooth' });
  };
  const onClick = (event: Event) => goTo(Number((event.currentTarget as HTMLElement).dataset.goto));
  const onFocusStep = (event: Event) => {
    if (mode !== 'step') onClick(event);
  };
  const onFocusHero = () => {
    if (scene && scrolled > stage.offsetHeight * 0.2) window.scrollTo({ top: 0 });
  };
  buttons.forEach((button) => {
    button.addEventListener('click', onClick);
    button.addEventListener('focus', onFocusStep);
  });
  copy.addEventListener('focusin', onFocusHero);

  let lastWidth = canvas.clientWidth;
  let lastHeight = canvas.clientHeight;
  const resize = new ResizeObserver(() => {
    if (canvas.clientWidth === lastWidth && canvas.clientHeight === lastHeight) return;
    lastWidth = canvas.clientWidth;
    lastHeight = canvas.clientHeight;
    redraw();
  });
  resize.observe(canvas);
  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    draw();
  });
  // Apilada, la escena es muy alta: solo importa si la portada está a la vista.
  onScreen.observe(scene ? stage : canvas);

  return () => {
    trigger?.kill();
    tween?.kill();
    gsap.ticker.remove(follow);
    stage.removeEventListener('pointermove', onPointerMove);
    stage.removeEventListener('pointerleave', onPointerLeave);
    resize.disconnect();
    onScreen.disconnect();
    buttons.forEach((button) => {
      button.removeEventListener('click', onClick);
      button.removeEventListener('focus', onFocusStep);
      button.removeAttribute('aria-current');
    });
    copy.removeEventListener('focusin', onFocusHero);
    steps.forEach((element, i) => element.toggleAttribute('data-active', i === 0));
    copy.style.pointerEvents = '';
    system.style.pointerEvents = '';
    gsap.set([copy, system, windowPanel], { clearProps: 'all' });
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    story.removeAttribute('data-scene');
    story.removeAttribute('data-ready');
  };
}
