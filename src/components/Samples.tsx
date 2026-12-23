// Fragmentos de interfaz de ejemplo. Todos los datos son ficticios y van rotulados.
// Cada uno cobra vida a su manera al entrar (ver Reveal); sin animación se ve el estado final.
import type { CSSProperties, ReactNode } from 'react';
import type { Dictionary, Row, ServiceLineId } from '../i18n/types';
import styles from './Samples.module.css';

interface Props {
  title: string;
  label: string;
  children: ReactNode;
}

function Frame({ title, label, children }: Props) {
  return (
    <figure className={`ch-ink ${styles.frame}`} data-reveal>
      <p className={styles.title}>{title}</p>
      {children}
      <figcaption className="sample-label">{label}</figcaption>
    </figure>
  );
}

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

const List = ({ rows, active, item }: { rows: Row[]; active?: number; item?: (index: number) => { className?: string; style?: CSSProperties } }) => (
  <ul className={styles.list}>
    {rows.map(([label, value], index) => {
      const extra = item?.(index);
      return (
        <li key={label} className={[index === active ? styles.active : '', extra?.className ?? ''].join(' ').trim() || undefined} style={extra?.style}>
          <span>{label}</span>
          <span>{value}</span>
        </li>
      );
    })}
  </ul>
);

export function samples(t: Dictionary['samples'], label: string): Record<ServiceLineId, ReactNode> {
  return {
    ia: (
      <Frame title={t.assistant} label={label}>
        <p className={styles.question}>{t.question}</p>
        <p className={`${styles.answer} ${styles.write}`} style={delay(250)}>{t.answer}</p>
        <p className={`${styles.source} ${styles.fade}`} style={delay(950)}>{t.source}</p>
        <p className={`${styles.question} ${styles.fade}`} style={delay(1400)}>{t.followUp}</p>
        <p className={`${styles.answer} ${styles.write}`} style={delay(1750)}>{t.followUpAnswer}</p>
      </Frame>
    ),
    crm: (
      <Frame title={t.funnel} label={label}>
        <div className={styles.board}>
          <div>
            <p>{t.stages[0]}</p>
            <span>{t.company}</span>
            <span>Andrés M.</span>
          </div>
          <div>
            <p>{t.stages[1]}</p>
            <span className={`${styles.active} ${styles.move}`} style={delay(400)}>Laura Ríos</span>
            <span>Camila P.</span>
          </div>
          <div>
            <p>{t.stages[2]}</p>
            <span>Julián T.</span>
          </div>
        </div>
        <List rows={t.tasks} active={0} item={(index) => (index === 0 ? { className: styles.fade, style: delay(1200) } : {})} />
      </Frame>
    ),
    erp: (
      <Frame title={t.inventory} label={label}>
        <table className={styles.table}>
          <thead>
            <tr>
              {t.columns.map((column) => (
                <th key={column} scope="col">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.stock.map(([item, amount], index) => (
              <tr key={item} className={index === 1 ? styles.low : undefined}>
                <td>{item}</td>
                <td>{amount}</td>
                <td>
                  {index === 1 ? (
                    <span className={styles.swap}>
                      <span className={styles.before} aria-hidden="true">{t.ok}</span>
                      <mark>{t.reorder}</mark>
                    </span>
                  ) : (
                    t.ok
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Frame>
    ),
    software: (
      <Frame title={t.bookings} label={label}>
        <List rows={t.bookingRows} active={t.bookingRows.length - 1} item={(index) => (index === t.bookingRows.length - 1 ? { className: styles.slide, style: delay(500) } : {})} />
      </Frame>
    ),
    automatizacion: (
      <Frame title={t.flowTitle} label={label}>
        <ol className={styles.flow}>
          {t.flow.map(([step, detail], index) => (
            <li key={step} className={index === t.flow.length - 1 ? styles.active : undefined} style={delay(150 + index * 450)}>
              {step}
              <small>{detail}</small>
            </li>
          ))}
        </ol>
      </Frame>
    ),
    web: (
      <Frame title={t.webTitle} label={label}>
        <List rows={t.webRows} active={0} item={(index) => ({ className: styles.drop, style: delay((t.webRows.length - 1 - index) * 220) })} />
      </Frame>
    ),
    ecommerce: (
      <Frame title={t.ordersTitle} label={label}>
        <ul className={styles.orders}>
          {t.orders.map(([order, status, stage], index) => (
            <li key={order}>
              <span>{order}</span>
              <span className={index === 0 ? styles.pending : undefined}>{status}</span>
              <i aria-hidden="true">
                {[1, 2, 3].map((part) => (
                  <b key={part} data-full={part <= stage ? '' : undefined} style={delay(150 + index * 120 + part * 180)} />
                ))}
              </i>
            </li>
          ))}
        </ul>
      </Frame>
    ),
    integraciones: (
      <Frame title={t.syncTitle} label={label}>
        <ul className={styles.sync}>
          {t.sync.map(([link, status], index) => (
            <li key={link} className={index === 2 ? styles.pending : undefined}>
              <span>{link}</span>
              <span>{status}</span>
              <i aria-hidden="true">
                <b style={delay(150 + index * 300)} />
              </i>
            </li>
          ))}
        </ul>
      </Frame>
    ),
    consultoria: (
      <Frame title={t.diagnosisTitle} label={label}>
        <List rows={t.diagnosis} active={3} item={(index) => ({ className: styles.mark, style: delay(150 + index * 320) })} />
      </Frame>
    ),
  };
}
