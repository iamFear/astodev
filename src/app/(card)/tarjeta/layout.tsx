// Layout raíz propio: la tarjeta no lleva cabecera, pie ni desplazamiento suave.
import type { ReactNode } from 'react';
import { fontClasses } from '../../../lib/fonts';
import '../../globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
