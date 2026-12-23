import { emailUrl, phone, salesEmail, whatsappUrl } from '../content/site';
import type { Locale } from '../i18n/config';
import { getDictionary } from '../i18n';
import styles from './Form.module.css';

interface Props {
  locale: Locale;
}

export default function DirectContact({ locale }: Props) {
  const t = getDictionary(locale).contact;
  return (
    <ul className={styles.direct}>
      <li>
        <span>{t.email}</span>
        <a href={emailUrl[locale]}>{salesEmail}</a>
      </li>
      <li>
        <span>WhatsApp</span>
        <a href={whatsappUrl[locale]} target="_blank" rel="noopener noreferrer">{phone}</a>
      </li>
      <li>
        <span>{t.location}</span>
        Medellín, Colombia
      </li>
    </ul>
  );
}
