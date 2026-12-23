import { figureCells, type FigureName } from '../lib/figures';

interface Props {
  name: FigureName;
  className?: string;
  limit?: number;
}

const fills = ['#8B1EFF', '#7DFF3A'];
const round = (value: number) => Math.round(value * 100) / 100;

export default function ModuleFigure({ name, className, limit = 240 }: Props) {
  const cells = figureCells(name, limit);
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {fills.map((fill, color) => (
        <path
          key={fill}
          fill={fill}
          d={cells
            .filter((cell) => cell.c === color)
            .map((cell) => `M${round(cell.x)} ${round(cell.y)}h${round(cell.w * 0.86)}v${round(cell.h * 0.86)}h${-round(cell.w * 0.86)}z`)
            .join('')}
        />
      ))}
    </svg>
  );
}
