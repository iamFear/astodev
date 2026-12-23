'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { whatsappUrl } from '../content/site';
import { blogPath, routes, type Locale } from '../i18n/config';
import type { Dictionary } from '../i18n/types';
import Button from './Button';
import styles from './Header.module.css';
import LanguageSwitch from './LanguageSwitch';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';

interface Props {
  locale: Locale;
  t: Dictionary['nav'];
  whatsappLabel: string;
}

export default function Header({ locale, t, whatsappLabel }: Props) {
  const navLinks = [
    { href: routes.services[locale], label: t.services },
    { href: routes.work[locale], label: t.work },
    { href: routes.pricing[locale], label: t.pricing },
    { href: routes.about[locale], label: t.about },
    ...(locale === 'es' ? [{ href: blogPath, label: t.blog }] : []),
  ];
  const menuLinks = [...navLinks, { href: routes.partners[locale], label: t.partners }, { href: routes.contact[locale], label: t.contact }];
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    element.showModal();
    document.documentElement.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 1040px)');
    const close = () => setOpen(false);
    desktop.addEventListener('change', close);
    return () => {
      desktop.removeEventListener('change', close);
      document.documentElement.style.overflow = '';
      element.close();
    };
  }, [open]);

  const current = (href: string) => (path?.startsWith(href) ? ('page' as const) : undefined);

  return (
    <header className={`${styles.header} ${atTop ? styles.top : ''}`}>
      <div className={`wrap ${styles.inner}`}>
        <Logo className={styles.logo} href={routes.home[locale]} label={t.home} />
        <nav className={styles.nav} aria-label={t.main}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} aria-current={current(link.href)}>{link.label}</a>
          ))}
        </nav>
        <div className={styles.side}>
          <LanguageSwitch locale={locale} label={t.language} />
          <Button href={routes.contact[locale]} className={styles.cta}>{t.cta}</Button>
          <a className={styles.iconLink} href={whatsappUrl[locale]} target="_blank" rel="noopener noreferrer" aria-label={whatsappLabel}>
            <WhatsAppIcon />
          </a>
          <button type="button" className={styles.menuButton} aria-haspopup="dialog" aria-expanded={open} aria-label={t.menu} onClick={() => setOpen(true)}>
            <span className={styles.menuText}>{t.menu}</span>
            <span className={styles.menuIcon} aria-hidden="true" />
          </button>
        </div>
      </div>
      <noscript>
        <nav className={styles.noScriptNav} aria-label={t.noScript}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
          <a href={routes.contact[locale]}>{t.cta}</a>
        </nav>
      </noscript>

      <dialog ref={dialog} className={styles.menu} aria-label={t.menu} onClose={() => setOpen(false)}>
        <div className={`wrap ${styles.inner}`}>
          <Logo className={styles.logo} href={routes.home[locale]} label={t.home} />
          <button type="button" className={styles.menuButton} onClick={() => setOpen(false)}>{t.close}</button>
        </div>
        <nav className={`wrap ${styles.menuLinks}`} aria-label={t.mobile}>
          {menuLinks.map((link) => (
            <a key={link.href} href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <Button href={routes.contact[locale]} onClick={() => setOpen(false)}>{t.cta}</Button>
        </nav>
      </dialog>
    </header>
  );
}
