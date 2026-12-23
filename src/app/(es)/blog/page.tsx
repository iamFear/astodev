import type { Metadata } from 'next';
import PageHead from '../../../components/PageHead';
import { formatDate, getPosts } from '../../../lib/blog';
import { pageMetadata } from '../../../lib/metadata';
import styles from './blog.module.css';

export const metadata: Metadata = pageMetadata({ locale: 'es', title: 'Blog', description: 'Artículos de Astodev sobre desarrollo web, automatización, inteligencia artificial y crecimiento digital.', path: '/blog/' });

export default function Blog() {
  return (
    <>
      <PageHead title="Ideas para crecer con tecnología." lead="Guías prácticas sobre inteligencia artificial, web, automatización y ventas online." figure="calendario" />
      <section className="ch-mist section" aria-label="Artículos">
        <ul className={`wrap ${styles.list}`}>
          {getPosts().map((post) => (
            <li key={post.slug}>
              <a href={`/blog/${encodeURIComponent(post.slug)}/`}>
                <time dateTime={post.date.toISOString().slice(0, 10)}>{formatDate(post.date)}</time>
                <h2>{post.title.replace(/\s*\|\s*Astodev$/, '')}</h2>
                <p>{post.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
