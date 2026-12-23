// 404 para toda la aplicación: hay un layout raíz por idioma, así que esta página es bilingüe y autónoma.
import type { Metadata } from 'next';
import Button from '../components/Button';
import Logo from '../components/Logo';
import Message from '../components/Message';
import { fontClasses } from '../lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Página no encontrada / Page not found · Astodev',
  description: 'El enlace que seguiste puede estar roto. The link you followed may be broken.',
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="es-CO" className={fontClasses}>
      <body>
        <header className="nf-head">
          <div className="wrap">
            <Logo className="nf-logo" />
          </div>
        </header>
        <main className="ch-ink">
          <Message title="Esta página no existe." text="El enlace que seguiste puede estar roto o la página fue movida." figure="fichas">
            <Button href="/">Volver al inicio</Button>
            <span lang="en" className="nf-en">
              This page does not exist.
              <Button href="/en/" variant="ghost">Go to the English home</Button>
            </span>
          </Message>
        </main>
      </body>
    </html>
  );
}
