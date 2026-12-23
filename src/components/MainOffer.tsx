import { mainOffer, priceOf } from '../content/offers';
import { routes, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n';
import Button from './Button';
import OfferExpand from './OfferExpand';
import styles from './MainOffer.module.css';

interface Props {
  locale: Locale;
  id?: string;
}

export default function MainOffer({ locale, id }: Props) {
  const d = getDictionary(locale);
  const t = d.mainOffer;
  return (
    <section id={id} className={`ch-ink ${styles.offer}`} aria-labelledby="oferta-titulo">
      <div className={styles.fill} data-expand aria-hidden="true" />
      <OfferExpand />
      <div className={`ch-violet wrap ${styles.content}`}>
        <div className={styles.lead}>
          <h2 id="oferta-titulo">{t.name}</h2>
          <p className="lead">{t.summary}</p>
          <p className={styles.price}>
            <span>{d.from}</span> {priceOf(locale, mainOffer)}
          </p>
          <Button href={`${routes.contact[locale]}?servicio=sistema`}>{d.cta.assessment}</Button>
        </div>
        <div>
          <ul className={styles.includes}>
            {t.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.guarantee}><strong>{t.guaranteeLabel}</strong> {t.guarantee}</p>
          <p className={styles.terms}>{d.pricingTerms}</p>
        </div>
      </div>
    </section>
  );
}
