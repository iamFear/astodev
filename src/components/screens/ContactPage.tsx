import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import ContactForm from '../ContactForm';
import DirectContact from '../DirectContact';
import form from '../Form.module.css';

interface Props {
  locale: Locale;
}

export default function ContactPage({ locale }: Props) {
  const d = getDictionary(locale);
  const t = d.contact;
  return (
    <>
      <header className="ch-ink page-head">
        <div className="wrap">
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </div>
      </header>
      <section className="ch-mist section" aria-label={t.formLabel}>
        <div className={`wrap ${form.layout}`}>
          <div>
            <h2>{t.directTitle}</h2>
            <DirectContact locale={locale} />
          </div>
          <ContactForm locale={locale} action={routes.thanks[locale]} t={d.form} needValues={getDictionary('es').form.needs} />
        </div>
      </section>
    </>
  );
}
