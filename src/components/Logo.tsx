interface Props {
  className?: string;
}

// Símbolo en 100×100: tu negocio (morado), el sistema (verde) y el cruce donde trabaja.
export function Symbol({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <rect x="10" y="10" width="54" height="54" rx="10" fill="#8B1EFF" />
      <rect x="36" y="36" width="54" height="54" rx="10" fill="#7DFF3A" />
      <rect x="36" y="36" width="28" height="28" fill="#0B0712" />
    </svg>
  );
}

interface LogoProps extends Props {
  href?: string;
  label?: string;
}

export default function Logo({ className, href = '/', label = 'Astodev, ir al inicio' }: LogoProps) {
  return (
    <a href={href} className={className} aria-label={label}>
      <Symbol />
      <span aria-hidden="true">astodev</span>
    </a>
  );
}
