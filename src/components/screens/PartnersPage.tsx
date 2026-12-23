import { commissionRate, projectValue } from '../../content/partners';
import { routes, type Locale } from '../../i18n/config';
import { formatMoney } from '../../i18n/format';
import { getDictionary } from '../../i18n';
import Button, { ButtonMark } from '../Button';
import Closing from '../Closing';
import DirectContact from '../DirectContact';
import form from '../Form.module.css';
import PartnerCalculator from '../PartnerCalculator';
import styles from './Partners.module.css';

interface Props {
  locale: Locale;
}

export default function PartnersPage({ locale }: Props) {
  const t = getDictionary(locale).partners;
  const f = getDictionary(locale).form;
  const example = projectValue[locale].initial;
  return (
    <>
      <header className="ch-ink page-head">
        <div className={`wrap ${styles.head}`}>
          <div>
            <h1>{t.title}</h1>
            <p className="lead">{t.lead}</p>
            <div className="actions">
              <Button href="#registro">{t.become}</Button>
              <Button href="#calculadora" variant="ghost">{t.seeCalculator}</Button>
            </div>
          </div>
          <dl className={`ch-violet ${styles.example}`}>
            <dt>{t.exampleSold}</dt>
            <dd>{formatMoney(locale, example)}</dd>
            <dt>{t.yourCommission}</dt>
            <dd className={styles.big}>{formatMoney(locale, example * commissionRate)}</dd>
          </dl>
        </div>
      </header>

      <section className="ch-mist section" id="como-funciona" aria-labelledby="como-titulo">
        <div className="wrap">
          <h2 id="como-titulo" className={styles.title}>{t.howTitle}</h2>
          <p className="lead">{t.howLead}</p>
          <ol className={styles.steps}>
            {t.steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ch-mist section" id="calculadora" aria-labelledby="calc-titulo">
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2 id="calc-titulo" className={styles.title}>{t.calculator.title}</h2>
            <p className="lead">{t.calculator.lead}</p>
          </div>
          <PartnerCalculator locale={locale} t={t.calculator} />
        </div>
      </section>

      <section className="ch-ink section" id="niveles" aria-labelledby="niveles-titulo">
        <div className="wrap">
          <h2 id="niveles-titulo" className={styles.title}>{t.tiersTitle}</h2>
          <p className="lead">{t.tiersLead}</p>
          <ul className={styles.tiers}>
            {t.tiers.map((tier) => (
              <li key={tier.name}>
                <h3>{tier.name}</h3>
                <div>
                  <p>{tier.audience}</p>
                  <p className="muted">{tier.items.join(' · ')}</p>
                  {tier.unlock ? <p className={styles.unlock}>{tier.unlock}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ch-ink section" id="condiciones" aria-labelledby="condiciones-titulo">
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2 id="condiciones-titulo" className={styles.title}>{t.rulesTitle}</h2>
            <p className="lead">{t.rulesLead}</p>
          </div>
          <dl className={styles.rules}>
            {t.rules.map((rule) => (
              <div key={rule.title}>
                <dt>{rule.title}</dt>
                <dd>{rule.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ch-mist section" id="registro" aria-labelledby="registro-titulo">
        <div className={`wrap ${form.layout}`}>
          <div>
            <h2 id="registro-titulo">{t.signupTitle}</h2>
            <p className="lead">{t.signupLead}</p>
            <DirectContact locale={locale} />
          </div>
          <form name="partners" method="POST" data-netlify="true" netlify-honeypot="bot-field" action={routes.thanksPartner[locale]} className={form.form}>
            <input type="hidden" name="form-name" value="partners" />
            <input type="hidden" name="idioma" value={locale} />
            <p className={form.honeypot} aria-hidden="true">
              <label>{f.honeypot} <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
            </p>
            <div className={form.field}>
              <label htmlFor="p-nombre">{t.form.name}</label>
              <input type="text" id="p-nombre" name="nombre" autoComplete="name" required />
            </div>
            <div className={form.pair}>
              <div className={form.field}>
                <label htmlFor="p-whatsapp">{t.form.whatsapp}</label>
                <input type="tel" id="p-whatsapp" name="whatsapp" autoComplete="tel" required />
              </div>
              <div className={form.field}>
                <label htmlFor="p-email">{t.form.email}</label>
                <input type="email" id="p-email" name="email" autoComplete="email" required />
              </div>
            </div>
            <div className={form.field}>
              <label htmlFor="p-ocupacion">{t.form.occupation}</label>
              <select id="p-ocupacion" name="ocupacion">
                {t.occupations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
            <div className={form.field}>
              <label htmlFor="p-origen">{t.form.origin}</label>
              <input type="text" id="p-origen" name="origen" placeholder={t.form.originPlaceholder} />
            </div>
            <button type="submit" className={`btn btn-primary ${form.submit}`}>
              {t.form.submit}
              <ButtonMark />
            </button>
          </form>
        </div>
      </section>
      <Closing locale={locale} title={t.closing.title} text={t.closing.text} />
    </>
  );
}
