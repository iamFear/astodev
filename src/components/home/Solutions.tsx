import { offerGroups, offers, priceOf } from '../../content/offers';
import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import styles from './Sections.module.css';

interface Props {
  locale: Locale;
}

export default function Solutions({ locale }: Props) {
  const d = getDictionary(locale);
  return (
    <section className={`ch-ink section ${styles.solutions}`} aria-labelledby="soluciones-titulo">
      <div className="wrap">
        <h2 id="soluciones-titulo" className={styles.title}>{d.home.solutionsTitle}</h2>
        {offerGroups.map((group) => (
          <div key={group} className={styles.group}>
            <h3>{d.groups[group]}</h3>
            <ul className={styles.rows}>
              {offers.filter((offer) => offer.group === group).map((offer) => {
                const text = d.offers[offer.id];
                return (
                <li key={offer.id}>
                  <a href={`${routes.services[locale]}#${offer.anchor}`} data-row>
                    <i className={styles.fill} aria-hidden="true" />
                    <span className={styles.rowName}>{text.name}</span>
                    <span className={styles.rowLine}>{text.summary}</span>
                    <span className={styles.rowPrice}>
                      {d.from} {priceOf(locale, offer)}
                      {text.priceNote ? <small> ({text.priceNote})</small> : null}
                    </span>
                  </a>
                </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
