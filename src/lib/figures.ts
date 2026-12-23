// Geometría de los módulos: la usan el canvas y los SVG estáticos.
export type ModuleColor = 0 | 1; // 0 morado, 1 verde

export interface Cell {
  x: number;
  y: number;
  w: number;
  h: number;
  c: ModuleColor;
}

export type FigureName = 'mensaje' | 'destello' | 'fichas' | 'calendario' | 'barras';

export const figureOrder: FigureName[] = ['mensaje', 'destello', 'fichas', 'calendario', 'barras'];

// Símbolo en 100×100: morado (10..64) y verde (36..90). La intersección (36..64) queda vacía.
export function symbolCells(counts: [number, number, number]): Cell[] {
  const segments = [
    [10, 36],
    [36, 64],
    [64, 90],
  ];
  const edges: [number, number][] = [];
  const zone: number[] = [];
  segments.forEach(([from, to], segment) => {
    const size = (to - from) / counts[segment];
    for (let i = 0; i < counts[segment]; i += 1) {
      edges.push([from + i * size, size]);
      zone.push(segment);
    }
  });
  const cells: Cell[] = [];
  edges.forEach(([y, h], row) => {
    edges.forEach(([x, w], column) => {
      const inViolet = zone[column] < 2 && zone[row] < 2;
      const inGreen = zone[column] > 0 && zone[row] > 0;
      if (inViolet === inGreen) return;
      cells.push({ x, y, w, h, c: inViolet ? 0 : 1 });
    });
  });
  return cells;
}

const inRect = (u: number, v: number, x0: number, y0: number, x1: number, y1: number) => u >= x0 && u <= x1 && v >= y0 && v <= y1;

const inRounded = (u: number, v: number, x0: number, y0: number, x1: number, y1: number, r: number) => {
  if (!inRect(u, v, x0, y0, x1, y1)) return false;
  const dx = Math.max(x0 + r - u, 0, u - (x1 - r));
  const dy = Math.max(y0 + r - v, 0, v - (y1 - r));
  return dx * dx + dy * dy <= r * r;
};

const shapes: Record<FigureName, (u: number, v: number) => ModuleColor | null> = {
  mensaje(u, v) {
    for (const x of [0.25, 0.44, 0.63]) {
      if (inRect(u, v, x, 0.35, x + 0.12, 0.47)) return 1;
    }
    if (inRounded(u, v, 0.06, 0.1, 0.94, 0.72, 0.16)) return 0;
    if (v > 0.7 && v < 0.92 && u > 0.18 && u < 0.18 + (0.92 - v) * 1.15) return 0;
    return null;
  },
  destello(u, v) {
    const star = (cx: number, cy: number, r: number) => Math.abs(u - cx) ** 0.62 + Math.abs(v - cy) ** 0.62 <= r ** 0.62;
    if (star(0.42, 0.56, 0.44)) return 1;
    if (star(0.8, 0.2, 0.2)) return 0;
    return null;
  },
  fichas(u, v) {
    const columns = [0.03, 0.365, 0.7];
    for (let column = 0; column < 3; column += 1) {
      const x = columns[column];
      if (inRect(u, v, x, 0.1, x + 0.27, 0.16)) return 0;
      const cards = 3 - column;
      for (let card = 0; card < cards; card += 1) {
        const y = 0.23 + card * 0.23;
        if (inRect(u, v, x, y, x + 0.27, y + 0.18)) return column === 2 ? 1 : 0;
      }
    }
    return null;
  },
  calendario(u, v) {
    if (inRect(u, v, 0.24, 0.04, 0.31, 0.2) || inRect(u, v, 0.69, 0.04, 0.76, 0.2)) return 0;
    if (inRect(u, v, 0.06, 0.12, 0.94, 0.3)) return 0;
    for (let row = 0; row < 3; row += 1) {
      for (let column = 0; column < 4; column += 1) {
        const x = 0.06 + column * 0.23;
        const y = 0.38 + row * 0.2;
        if (inRect(u, v, x, y, x + 0.18, y + 0.15)) return row === 1 && column === 2 ? 1 : 0;
      }
    }
    return null;
  },
  barras(u, v) {
    const heights = [0.28, 0.44, 0.38, 0.62, 0.82];
    if (inRect(u, v, 0.03, 0.9, 0.97, 0.95)) return 0;
    for (let bar = 0; bar < heights.length; bar += 1) {
      const x = 0.06 + bar * 0.186;
      if (inRect(u, v, x, 0.86 - heights[bar], x + 0.13, 0.86)) return bar === 4 ? 1 : 0;
    }
    return null;
  },
};

function rasterize(name: FigureName, resolution: number): Cell[] {
  const cells: Cell[] = [];
  const size = 100 / resolution;
  for (let row = 0; row < resolution; row += 1) {
    for (let column = 0; column < resolution; column += 1) {
      const color = shapes[name]((column + 0.5) / resolution, (row + 0.5) / resolution);
      if (color !== null) cells.push({ x: column * size, y: row * size, w: size, h: size, c: color });
    }
  }
  return cells;
}

// Retícula más fina que cabe en el número de módulos disponibles.
export function figureCells(name: FigureName, limit: number): Cell[] {
  let best = rasterize(name, 12);
  for (let resolution = 13; resolution <= 56; resolution += 1) {
    const cells = rasterize(name, resolution);
    if (cells.length <= limit) best = cells;
  }
  return best;
}
