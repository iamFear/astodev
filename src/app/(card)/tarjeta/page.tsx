import type { Metadata, Viewport } from 'next';
import KeepAwake from '../../../components/KeepAwake';
import { Symbol } from '../../../components/Logo';
import { cardQr } from '../../../content/cardQr';
import { cardWhatsappUrl, phone, siteUrl } from '../../../content/site';
import { pageMetadata } from '../../../lib/metadata';
import styles from './tarjeta.module.css';

export const metadata: Metadata = {
  ...pageMetadata({
    locale: 'es',
    title: 'Tarjeta de Daniel Burgoa · Astodev',
    description: 'Daniel Burgoa, fundador y CEO de Astodev. Escanea el código para escribirnos por WhatsApp.',
    path: '/tarjeta/',
    noindex: true,
  }),
  metadataBase: new URL(siteUrl),
  manifest: '/tarjeta.webmanifest',
  icons: {
    icon: { url: '/favicon.svg', type: 'image/svg+xml' },
    apple: '/img/tarjeta/icono-180.png',
  },
  appleWebApp: { capable: true, title: 'Tarjeta', statusBarStyle: 'black-translucent' },
};

export const viewport: Viewport = { themeColor: '#0B0712', viewportFit: 'cover' };

// Zona de silencio del QR, en módulos.
const quiet = 4;
const box = cardQr.size + quiet * 2;

export default function CardPage() {
  return (
    <main className={styles.card}>
      <div className={styles.brand}>
        <Symbol />
        <span>astodev</span>
      </div>

      <div>
        <h1 className={styles.name}>Daniel Burgoa</h1>
        <p className={styles.role}>Fundador y CEO</p>
      </div>

      <div className={styles.stage}>
        <div className={styles.panel}>
          <svg
            viewBox={`${-quiet} ${-quiet} ${box} ${box}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label="Código QR para escribir a Astodev por WhatsApp"
          >
            <rect className={styles.paper} x={-quiet} y={-quiet} width={box} height={box} />
            <path className={styles.modules} d={cardQr.d} />
          </svg>
        </div>
      </div>

      <div className={styles.contact}>
        <p>Escanéame para escribirnos por WhatsApp</p>
        <a className={styles.phone} href={cardWhatsappUrl} target="_blank" rel="noopener noreferrer">{phone}</a>
        <a href="/">astodev.com</a>
      </div>

      <KeepAwake />
    </main>
  );
}
