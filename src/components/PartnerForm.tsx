'use client';

import type { Locale } from '../i18n/config';
import type { Dictionary } from '../i18n/types';
import { useFormDelivery } from '../lib/useFormDelivery';
import { ButtonMark } from './Button';
import styles from './Form.module.css';

interface Props {
  locale: Locale;
  action: string;
  t: Dictionary['partners']['form'];
  occupations: Dictionary['partners']['occupations'];
  honeypot: Dictionary['form']['honeypot'];
  sendingLabel: Dictionary['form']['sending'];
}

export default function PartnerForm({ locale, action, t, occupations, honeypot, sendingLabel }: Props) {
  const { sending, submit } = useFormDelivery(action);

  return (
    <form name="partners" method="POST" data-netlify="true" netlify-honeypot="bot-field" action={action} className={styles.form} onSubmit={submit}>
      <input type="hidden" name="form-name" value="partners" />
      <input type="hidden" name="idioma" value={locale} />
      <p className={styles.honeypot} aria-hidden="true">
        <label>{honeypot} <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <div className={styles.field}>
        <label htmlFor="p-nombre">{t.name}</label>
        <input type="text" id="p-nombre" name="nombre" autoComplete="name" required />
      </div>
      <div className={styles.pair}>
        <div className={styles.field}>
          <label htmlFor="p-whatsapp">{t.whatsapp}</label>
          <input type="tel" id="p-whatsapp" name="whatsapp" autoComplete="tel" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="p-email">{t.email}</label>
          <input type="email" id="p-email" name="email" autoComplete="email" required />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="p-ocupacion">{t.occupation}</label>
        <select id="p-ocupacion" name="ocupacion">
          {occupations.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="p-origen">{t.origin}</label>
        <input type="text" id="p-origen" name="origen" placeholder={t.originPlaceholder} />
      </div>
      <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={sending} aria-busy={sending}>
        {sending ? sendingLabel : t.submit}
        <ButtonMark />
      </button>
    </form>
  );
}
