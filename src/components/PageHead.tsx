import type { ReactNode } from 'react';
import type { FigureName } from '../lib/figures';
import AssembleFigure from './AssembleFigure';
import ModuleFigure from './ModuleFigure';
import styles from './PageHead.module.css';

interface Props {
  title: string;
  lead: string;
  figure?: FigureName;
  children?: ReactNode;
}

export default function PageHead({ title, lead, figure, children }: Props) {
  return (
    <header className={`ch-ink page-head ${styles.head}`}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {children}
        </div>
        {figure ? (
          <AssembleFigure name={figure} className={styles.figure}>
            <ModuleFigure name={figure} limit={300} />
          </AssembleFigure>
        ) : null}
      </div>
    </header>
  );
}
