import { commissionRate, projectValue } from '../../content/partners';
import { routes, type Locale } from '../../i18n/config';
import { formatMoney } from '../../i18n/format';
import { getDictionary } from '../../i18n';
import Button from '../Button';
import Closing from '../Closing';
import DirectContact from '../DirectContact';
import form from '../Form.module.css';
import PartnerCalculator from '../PartnerCalculator';
import PartnerForm from '../PartnerForm';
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
          <PartnerForm
            locale={locale}
            action={routes.thanksPartner[locale]}
            t={t.form}
            occupations={t.occupations}
            honeypot={f.honeypot}
            sendingLabel={f.sending}
          />
        </div>
      </section>
      <Closing locale={locale} title={t.closing.title} text={t.closing.text} />
    </>
  );
}
