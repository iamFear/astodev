import type { ReactNode } from 'react';
import type { Dictionary } from '../../i18n/types';
import type { FigureName } from '../../lib/figures';
import styles from './Story.module.css';

interface SystemStep {
  title: string;
  text: string;
  figure: FigureName;
  ui: ReactNode;
}

const Rows = ({ rows }: { rows: [string, string][] }) => (
  <dl className={styles.rows}>
    {rows.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

const figures: FigureName[] = ['mensaje', 'destello', 'fichas', 'calendario', 'barras'];

export function systemSteps({ steps, ui }: Dictionary['home']): SystemStep[] {
  const content: ReactNode[] = [
    <>
      <p className={styles.uiTitle}>{ui.newContact} <span className={styles.chipLive}>{ui.unattended}</span></p>
      <p className={styles.quote}>{ui.question}</p>
      <Rows rows={[[ui.name, 'Laura Ríos'], [ui.origin, 'WhatsApp'], [ui.time, ui.clock]]} />
    </>,
    <>
      <p className={styles.uiTitle}>{ui.replySent} <span className={styles.chip}>{ui.clock}</span></p>
      <p className={styles.quote}>{ui.reply}</p>
      <Rows rows={[[ui.source, ui.sourceValue], [ui.unknown, ui.unknownValue]]} />
    </>,
    <>
      <p className={styles.uiTitle}>{ui.funnel}</p>
      <div className={styles.board}>
        <div>
          <p>{ui.stages[0]}</p>
          <span>Andrés M.</span>
        </div>
        <div>
          <p>{ui.stages[1]}</p>
          <span className={styles.current}>Laura Ríos</span>
          <span>Camila P.</span>
        </div>
        <div>
          <p>{ui.stages[2]}</p>
          <span>Julián T.</span>
        </div>
      </div>
      <Rows rows={[[ui.owner, 'Marcela'], [ui.nextTask, ui.nextTaskValue]]} />
    </>,
    <>
      <p className={styles.uiTitle}>{ui.saturday} <span className={styles.chip}>{ui.confirmed}</span></p>
      <ul className={styles.slots}>
        {ui.slots.map(([time, who], index) => (
          <li key={time} className={index === 1 ? styles.current : undefined}><span>{time}</span><span>{who}</span></li>
        ))}
      </ul>
      <Rows rows={[[ui.quote, ui.quoteValue]]} />
    </>,
    <>
      <p className={styles.uiTitle}>{ui.panel}</p>
      <div className={styles.totals}>
        {['48', '46', '2'].map((total, index) => (
          <p key={total}><strong>{total}</strong>{ui.totals[index]}</p>
        ))}
      </div>
      <Rows rows={ui.channels} />
    </>,
  ];
  return steps.map((step, index) => ({ ...step, figure: figures[index], ui: content[index] }));
}
