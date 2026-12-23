import type { Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import styles from './Sections.module.css';

interface Props {
  locale: Locale;
}

export default function Process({ locale }: Props) {
  const d = getDictionary(locale);
  return (
    <section className="ch-mist section" aria-labelledby="proceso-titulo">
      <div className="wrap">
        <h2 id="proceso-titulo" className={styles.title}>{d.home.processTitle}</h2>
        <ol className={styles.process}>
          {d.workSteps.map((step, index) => (
            <li key={step.title} data-reveal>
              <span className={styles.number}>{index + 1}</span>
              <h3>{step.title}</h3>
              <p className={styles.detail}>{step.detail}</p>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
