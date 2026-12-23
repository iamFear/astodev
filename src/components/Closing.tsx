import { whatsappUrl } from '../content/site';
import { routes, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n';
import Button from './Button';
import styles from './Closing.module.css';

interface Props {
  locale: Locale;
  title?: string;
  text?: string;
}

export default function Closing({ locale, title, text }: Props) {
  const d = getDictionary(locale);
  return (
    <section className={`ch-grape section ${styles.closing}`} aria-labelledby="cierre-titulo">
      <div className="wrap">
        <h2 id="cierre-titulo" data-lit>
          {(title ?? d.closing.title).split(' ').map((word, index) => (
            <span key={index}>{word} </span>
          ))}
        </h2>
        <p className="lead">{text ?? d.closing.text}</p>
        <div className="actions">
          <Button href={routes.contact[locale]}>{d.cta.assessment}</Button>
          <Button href={whatsappUrl[locale]} variant="ghost" target="_blank" rel="noopener noreferrer">{d.cta.whatsapp}</Button>
        </div>
      </div>
    </section>
  );
}
