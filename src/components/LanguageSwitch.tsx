'use client';

import { usePathname } from 'next/navigation';
import type { MouseEvent } from 'react';
import { equivalentPath, locales, type Locale } from '../i18n/config';
import styles from './LanguageSwitch.module.css';

interface Props {
  locale: Locale;
  label: string;
}

// El nombre empieza por el texto visible (ES / EN) para quien navega por voz.
const names: Record<Locale, string> = { es: 'ES: ver en español', en: 'EN: view in English' };

export default function LanguageSwitch({ locale, label }: Props) {
  const path = usePathname() ?? '/';

  // Conserva parámetros y ancla de la página actual.
  const keep = (event: MouseEvent<HTMLAnchorElement>, target: Locale) => {
    event.currentTarget.href = `${equivalentPath(path, target)}${window.location.search}${window.location.hash}`;
  };

  return (
    <div className={styles.switch} role="group" aria-label={label}>
      {locales.map((item) => (
        <a
          key={item}
          href={item === locale ? path : equivalentPath(path, item)}
          hrefLang={item}
          lang={item}
          aria-label={names[item]}
          aria-current={item === locale ? 'true' : undefined}
          onClick={(event) => keep(event, item)}
          onAuxClick={(event) => keep(event, item)}
        >
          {item.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
