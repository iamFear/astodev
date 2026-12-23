import { monthly, offerGroups, offers, priceOf, type OfferId } from '../../content/offers';
import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import Closing from '../Closing';
import MainOffer from '../MainOffer';
import PageHead from '../PageHead';
import styles from './Pricing.module.css';

interface Props {
  locale: Locale;
}

// Anclas que ya circulan en enlaces externos.
const anchors: Partial<Record<OfferId, string>> = { automatizacion: 'automatizacion', web: 'web', tienda: 'ecommerce', software: 'software' };

export default function PricingPage({ locale }: Props) {
  const d = getDictionary(locale);
  const t = d.pricing;
  return (
    <>
      <PageHead title={t.title} lead={d.pricingTerms} figure="barras">
        <p className={styles.payment}>{d.paymentTerms}</p>
      </PageHead>

      <MainOffer locale={locale} id="sistema" />

      <div className="ch-mist section">
        <div className="wrap">
          {offerGroups.map((group) => (
            <section key={group} className={styles.group} aria-labelledby={`grupo-${group}`}>
              <h2 id={`grupo-${group}`}>{d.groups[group]}</h2>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {t.columns.map((column) => (
                      <th key={column} scope="col">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {offers.filter((offer) => offer.group === group).map((offer) => {
                    const text = d.offers[offer.id];
                    return (
                      <tr key={offer.id} id={anchors[offer.id]}>
                        <th scope="row">
                          <a href={`${routes.contact[locale]}?servicio=${offer.id}`}>{text.name}</a>
                          <span>{text.summary}</span>
                        </th>
                        <td>
                          <ul>
                            {text.includes.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </td>
                        <td className={styles.price}>
                          <span>{d.from} </span>
                          {priceOf(locale, offer)}
                          {text.priceNote ? <small>{text.priceNote}</small> : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          ))}
          <p className={styles.terms}>{d.pricingTerms}</p>
        </div>
      </div>

      <section id="recurrente" className="ch-ink section" aria-labelledby="mensual-titulo">
        <div className="wrap">
          <h2 id="mensual-titulo">{t.monthlyTitle}</h2>
          <dl className={styles.monthly}>
            {monthly.map((plan) => (
              <div key={plan.id}>
                <dt>{plan.id === 'care' ? 'Astodev Care' : 'Astodev Growth'}</dt>
                <dd className={styles.amount}>{d.from} {priceOf(locale, plan)}<small> {d.perMonth}</small></dd>
                <dd className="muted">{d.monthly[plan.id]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ch-mist section" aria-labelledby="faq-titulo">
        <div className={`wrap ${styles.faqGrid}`}>
          <h2 id="faq-titulo">{t.faqTitle}</h2>
          <div>
            {t.faqs.map((faq) => (
              <details key={faq.question} className={styles.faq}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Closing locale={locale} title={t.closing.title} text={t.closing.text} />
    </>
  );
}
