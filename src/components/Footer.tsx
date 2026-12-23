import { emailUrl, instagramUrl, linkedinUrl, salesEmail, whatsappUrl } from '../content/site';
import { blogPath, routes, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n';
import styles from './Footer.module.css';

interface Props {
  locale: Locale;
}

export default function Footer({ locale }: Props) {
  const d = getDictionary(locale);
  const t = d.footer;
  const columns = [
    {
      title: t.services,
      links: (Object.keys(t.lines) as (keyof typeof t.lines)[]).map((id) => ({ href: `${routes.services[locale]}#${id}`, label: t.lines[id] })),
    },
    {
      title: t.company,
      links: [
        { href: routes.about[locale], label: d.nav.about },
        { href: routes.work[locale], label: d.nav.work },
        { href: routes.pricing[locale], label: d.nav.pricing },
        { href: blogPath, label: d.nav.blogInFooter },
        { href: routes.partners[locale], label: d.nav.partners },
        { href: routes.contact[locale], label: d.nav.contact },
      ],
    },
  ];
  const year = new Date().getFullYear();
  return (
    <footer className={`ch-ink ${styles.footer}`}>
      <div className={`wrap ${styles.columns}`}>
        <p className={styles.claim}>{t.claim}</p>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2>{column.title}</h2>
            <ul className={styles.list}>
              {column.links.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2>{t.contact}</h2>
          <ul className={styles.list}>
            <li><a href={emailUrl[locale]}>{salesEmail}</a></li>
            <li><a href={whatsappUrl[locale]} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className={`wrap ${styles.giant}`} aria-hidden="true">
        <svg className={styles.marks} viewBox="0 0 100 100" focusable="false">
          <rect className={styles.violet} x="10" y="10" width="54" height="54" rx="10" fill="#8B1EFF" />
          <rect className={styles.neon} x="36" y="36" width="54" height="54" rx="10" fill="#7DFF3A" />
          <rect className={styles.cross} x="36" y="36" width="28" height="28" fill="#0B0712" />
        </svg>
        <svg className={styles.word} viewBox="0 0 1000 250" focusable="false">
          <text x="0" y="190" textLength="1000" lengthAdjust="spacingAndGlyphs">astodev</text>
        </svg>
      </div>
      <p className={`wrap ${styles.legal}`}>© {year} Astodev. {t.rights}</p>
    </footer>
  );
}
