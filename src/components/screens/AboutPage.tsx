import type { Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import Closing from '../Closing';
import JsonLd from '../JsonLd';
import PageHead from '../PageHead';
import styles from './About.module.css';

interface Props {
  locale: Locale;
}

export default function AboutPage({ locale }: Props) {
  const t = getDictionary(locale).about;
  return (
    <>
      <JsonLd locale={locale} />
      <PageHead title={t.title} lead={t.lead} figure="destello" />

      <section className="ch-mist section" aria-labelledby="quienes-titulo">
        <div className={`wrap ${styles.story}`}>
          <div>
            <h2 id="quienes-titulo">{t.whoTitle}</h2>
          </div>
          <div className={styles.text}>
            {t.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <dl className={`wrap ${styles.purpose}`}>
          {[t.mission, t.vision].map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="daniel-burgoa" className="ch-violet section" aria-labelledby="fundador-nombre">
        <div className={`wrap ${styles.founder}`}>
          <figure>
            <img src="/daniel-burgoa.webp" width={400} height={400} alt={t.photoAlt} loading="lazy" decoding="async" />
          </figure>
          <div>
            <h2 id="fundador-nombre">Daniel Burgoa</h2>
            <p className={styles.role}>{t.role}</p>
            <p className="lead">{t.bio}</p>
          </div>
        </div>
      </section>

      <section className="ch-ink section" aria-labelledby="principios-titulo">
        <div className="wrap">
          <h2 id="principios-titulo">{t.principlesTitle}</h2>
          <ul className={styles.principles}>
            {t.principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing locale={locale} />
    </>
  );
}
