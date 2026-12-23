import { getOffer, priceOf, type OfferId } from '../../content/offers';
import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import type { ServiceLineId } from '../../i18n/types';
import Button from '../Button';
import Closing from '../Closing';
import PageHead from '../PageHead';
import Reveal from '../Reveal';
import { samples } from '../Samples';
import styles from './Services.module.css';

interface Props {
  locale: Locale;
}

const lines: { id: ServiceLineId; offerIds: OfferId[] }[] = [
  { id: 'ia', offerIds: ['chatbot', 'agente-comercial', 'asistente-interno'] },
  { id: 'crm', offerIds: ['crm', 'gestion-comercial'] },
  { id: 'erp', offerIds: ['erp'] },
  { id: 'software', offerIds: ['software'] },
  { id: 'automatizacion', offerIds: ['automatizacion'] },
  { id: 'web', offerIds: ['web'] },
  { id: 'ecommerce', offerIds: ['tienda'] },
  { id: 'integraciones', offerIds: ['automatizacion'] },
  { id: 'consultoria', offerIds: [] },
];

export default function ServicesPage({ locale }: Props) {
  const d = getDictionary(locale);
  const t = d.services;
  const sample = samples(d.samples, d.exampleData);
  return (
    <>
      <PageHead title={t.title} lead={t.lead} figure="fichas">
        <nav className={styles.index} aria-label={t.indexLabel}>
          {lines.map((line) => (
            <a key={line.id} href={`#${line.id}`}>{t.lines[line.id].name}</a>
          ))}
        </nav>
      </PageHead>

      {lines.map(({ id, offerIds }, index) => {
        const line = t.lines[id];
        return (
          <section key={id} id={id} className={`section ${index % 2 ? 'ch-ink' : 'ch-mist'} ${styles.block}`} aria-labelledby={`${id}-titulo`}>
            <div className={`wrap ${styles.grid}`}>
              <div>
                <p className={styles.name}>{line.name}</p>
                <h2 id={`${id}-titulo`}>{line.title}</h2>
                <p className="lead">{line.audience}</p>
                <ul className={styles.offers}>
                  {offerIds.map((offerId) => {
                    const offer = getOffer(offerId);
                    const text = d.offers[offerId];
                    return (
                      <li key={offerId}>
                        <div className={styles.offerHead}>
                          <h3>{text.name}</h3>
                          <p>
                            {d.from} <strong>{priceOf(locale, offer)}</strong>
                            {text.priceNote ? ` (${text.priceNote})` : ''}
                          </p>
                        </div>
                        <p className="muted">{text.summary}</p>
                        <p className={styles.includes}><span className="sr-only">{t.includes} </span>{text.includes.join(' · ')}</p>
                      </li>
                    );
                  })}
                </ul>
                {line.extras ? (
                  <ul className={styles.extras}>
                    {line.extras.map((extra) => (
                      <li key={extra}>{extra}</li>
                    ))}
                  </ul>
                ) : null}
                {line.note ? <p className={styles.note}>{line.note}</p> : null}
                <Button href={`${routes.contact[locale]}?servicio=${offerIds[0] ?? 'consultoria'}`} className={styles.cta}>{d.cta.requestAssessment}</Button>
              </div>
              <div className={styles.sample}>{sample[id]}</div>
            </div>
          </section>
        );
      })}
      <Closing locale={locale} title={t.closing.title} text={t.closing.text} />
      <Reveal />
    </>
  );
}
