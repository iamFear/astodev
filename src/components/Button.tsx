import type { AnchorHTMLAttributes } from 'react';

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: 'primary' | 'ghost';
}

export const ButtonMark = () => (
  <span className="btn-mark" aria-hidden="true">
    <i />
    <i />
  </span>
);

export default function Button({ variant = 'primary', className = '', children, ...props }: Props) {
  return (
    <a className={`btn btn-${variant} ${className}`} {...props}>
      {children}
      <ButtonMark />
    </a>
  );
}
