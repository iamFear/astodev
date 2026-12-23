import type { ReactNode } from 'react';
import ModuleFigure from './ModuleFigure';
import styles from './Message.module.css';
import type { FigureName } from '../lib/figures';

interface Props {
  title: string;
  text: string;
  figure: FigureName;
  children: ReactNode;
}

export default function Message({ title, text, figure, children }: Props) {
  return (
    <section className={`ch-ink ${styles.message}`}>
      <div className="wrap">
        <ModuleFigure name={figure} className={styles.figure} />
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        <div className="actions">{children}</div>
      </div>
    </section>
  );
}
