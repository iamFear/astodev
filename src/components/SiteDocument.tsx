// Documento compartido: cada idioma tiene su layout raíz para declarar su propio `lang`.
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../app/globals.css';
import { siteUrl } from '../content/site';
import { htmlLang, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n';
import { fontClasses } from '../lib/fonts';
import Footer from './Footer';
import Header from './Header';
import SmoothScroll from './SmoothScroll';

export const documentMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};

export const documentViewport: Viewport = { themeColor: '#0B0712' };

interface Props {
  locale: Locale;
  children: ReactNode;
}

export default function SiteDocument({ locale, children }: Props) {
  const d = getDictionary(locale);
  return (
    <html lang={htmlLang[locale]} className={fontClasses} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement.classList;d.add('js');if(matchMedia('(prefers-reduced-motion: no-preference)').matches)d.add('motion')" }} />
      </head>
      <body>
        <a className="skip-link" href="#contenido">{d.skip}</a>
        <Header locale={locale} t={d.nav} whatsappLabel={d.whatsappLabel} />
        <main id="contenido" tabIndex={-1}>{children}</main>
        <Footer locale={locale} />
        <SmoothScroll />
      </body>
    </html>
  );
}
