import { projects } from '../../content/projects';
import { routes, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n';
import ProjectShot from '../ProjectShot';
import styles from './Sections.module.css';

const columns = 24;

interface Props {
  locale: Locale;
}

export default function Projects({ locale }: Props) {
  const d = getDictionary(locale);
  return (
    <section className={`ch-mist section ${styles.projects}`} aria-labelledby="proyectos-titulo">
      <div className={styles.stairs} data-stairs aria-hidden="true">
        {Array.from({ length: columns }, (_, i) => (
          <i key={i} style={{ height: `calc(var(--step) * ${1 + Math.floor((i * 5) / columns)})` }} />
        ))}
      </div>
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="proyectos-titulo" className={styles.title}>{d.home.projectsTitle}</h2>
          <a className="text-link" href={routes.work[locale]}>{d.home.projectsLink}</a>
        </div>
        <div data-projects>
          {projects.map((project) => {
            const text = d.projects[project.id];
            return (
            <article key={project.id} className={styles.project} data-project>
              <a className={styles.shot} data-shot href={project.website} target="_blank" rel="noopener noreferrer" aria-label={`${d.work.visit} ${text.title} (${d.newTab})`}>
                <ProjectShot project={project} alt={text.alt} sizes="(min-width: 900px) 62vw, 100vw" />
              </a>
              <div className={styles.projectText}>
                <p className={styles.sector}>{text.sector}</p>
                <h3>{text.title}</h3>
                <p>{text.line}</p>
                <a className="text-link" href={`${routes.work[locale]}#${project.id}`}>
                  {d.home.seeCase}<span className="sr-only"> {d.home.of} {text.title}</span>
                </a>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
