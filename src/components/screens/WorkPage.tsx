import { projects } from '../../content/projects';
import type { Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import Button from '../Button';
import Closing from '../Closing';
import PageHead from '../PageHead';
import ProjectShot from '../ProjectShot';
import Reveal from '../Reveal';
import styles from './Work.module.css';

interface Props {
  locale: Locale;
}

export default function WorkPage({ locale }: Props) {
  const d = getDictionary(locale);
  const t = d.work;
  return (
    <>
      <PageHead title={t.title} lead={t.lead}>
        <nav className={styles.index} aria-label={t.indexLabel}>
          {projects.map((project) => (
            <a key={project.id} href={`#${project.id}`}>{d.projects[project.id].title}</a>
          ))}
        </nav>
      </PageHead>

      <div className="ch-mist">
        {projects.map((project, index) => {
          const text = d.projects[project.id];
          return (
            <article key={project.id} id={project.id} className={`section ${styles.project}`}>
              <div className="wrap">
                <div className={styles.shot} data-reveal>
                  <ProjectShot project={project} alt={text.alt} sizes="(min-width: 900px) 92vw, 100vw" eager={index === 0} />
                  <span className={styles.curtain} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className={styles.grid}>
                  <div>
                    <p className={styles.sector}>{text.sector}</p>
                    <h2>{text.title}</h2>
                    <p className={styles.summary}>{text.summary}</p>
                    <div className={`actions ${styles.actions}`}>
                      <Button href={project.website} target="_blank" rel="noopener noreferrer">{t.visit} {text.title}</Button>
                      {project.repository ? (
                        <a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">
                          {t.repository}<span className="sr-only"> {d.home.of} {text.title}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <dl className={styles.story}>
                    <dt>{t.challenge}</dt>
                    <dd>{text.challenge}</dd>
                    <dt>{t.solution}</dt>
                    <dd>{text.solution}</dd>
                    <dt>{t.scope}</dt>
                    <dd>{text.deliverables.join(' · ')}</dd>
                  </dl>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <Closing locale={locale} title={t.closing.title} text={t.closing.text} />
      <Reveal />
    </>
  );
}
