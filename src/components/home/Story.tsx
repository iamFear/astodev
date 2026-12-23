import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import AssembleFigure from '../AssembleFigure';
import Button from '../Button';
import { Symbol } from '../Logo';
import ModuleFigure from '../ModuleFigure';
import styles from './Story.module.css';
import StoryMotion from './StoryMotion';
import { systemSteps } from './systemSteps';

interface Props {
  locale: Locale;
}

export default function Story({ locale }: Props) {
  const d = getDictionary(locale);
  const t = d.home;
  const steps = systemSteps(t);
  return (
    <section className={`ch-ink ${styles.story}`} data-story>
      <div className={styles.stage} data-stage>
        <div className={styles.hero} data-hero>
          <canvas className={styles.canvas} data-canvas aria-hidden="true" />
          <div className={`wrap ${styles.copyWrap}`}>
            <div className={styles.copy} data-copy>
              <h1>{t.h1.replace(/ (IA|AI)\.$/, '\u00a0$1.')}</h1>
              <p className="lead">{t.lead}</p>
              <div className="actions">
                <Button href={routes.contact[locale]}>{d.cta.assessment}</Button>
                <Button href={routes.pricing[locale]} variant="ghost">{d.cta.pricing}</Button>
              </div>
            </div>
          </div>
          <div className={styles.symbol} data-symbol aria-hidden="true">
            <Symbol className={styles.symbolSvg} />
            <div className={styles.window} data-window>
              <ul>
                {t.windowSteps.map((item, index) => (
                  <li key={item}>
                    <span>{item}</span>
                    <small>{t.windowData[index]}</small>
                  </li>
                ))}
              </ul>
              <p>{d.exampleData}</p>
            </div>
          </div>
        </div>

        <div className={styles.system} data-system>
          <div className={`wrap ${styles.systemInner}`}>
            <div className={styles.systemHead}>
              <h2>{t.systemTitle}</h2>
              <p className="sample-label">{d.exampleData}</p>
            </div>
            <ol className={styles.steps}>
              {steps.map((step, index) => (
                <li key={step.title} className={styles.step} data-step data-active={index === 0 ? '' : undefined}>
                  <div className={styles.stepText}>
                    <p className={styles.count}>{t.stepCount.replace('{n}', String(index + 1)).replace('{total}', String(steps.length))}</p>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                  <div className={styles.figure} data-figure>
                    <AssembleFigure name={step.figure} className={styles.assemble} limit={240} onView>
                      <ModuleFigure name={step.figure} />
                    </AssembleFigure>
                  </div>
                  <div className={styles.ui} data-reveal>{step.ui}</div>
                </li>
              ))}
            </ol>
            <div className={styles.indicator} role="group" aria-label={t.goToStep}>
              {steps.map((step, index) => (
                <button key={step.title} type="button" data-goto={index}>
                  <i aria-hidden="true" />
                  <span>{step.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <StoryMotion />
    </section>
  );
}
