import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Closing from '../../../../components/Closing';
import { formatDate, getPosts, normalizeSlug, renderMarkdown } from '../../../../lib/blog';
import { pageMetadata } from '../../../../lib/metadata';
import styles from '../blog.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

// El parámetro puede llegar codificado y en NFD; se compara siempre en NFC.
async function findPost(params: Props['params']) {
  const { slug } = await params;
  const wanted = normalizeSlug(decodeURIComponent(slug));
  return getPosts().find((post) => post.slug === wanted);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  if (!post) return {};
  return pageMetadata({ locale: 'es', title: post.title, description: post.description, path: `/blog/${encodeURIComponent(post.slug)}/` });
}

export default async function BlogPost({ params }: Props) {
  const post = await findPost(params);
  if (!post) notFound();
  const html = await renderMarkdown(post.body);
  return (
    <>
      <article>
        <header className="ch-ink page-head">
          <div className={`wrap ${styles.narrow}`}>
            <p className={styles.meta}>
              <a href="/blog/">Blog</a>
              <time dateTime={post.date.toISOString().slice(0, 10)}>{formatDate(post.date)}</time>
              <span>{post.author}</span>
            </p>
            <h1 className={styles.postTitle}>{post.title.replace(/\s*\|\s*Astodev$/, '')}</h1>
            <p className="lead">{post.description}</p>
          </div>
        </header>
        <div className="ch-mist section">
          <div className={`wrap ${styles.narrow}`}>
            {post.image ? <img className={styles.cover} src={post.image} alt="" width={1200} height={630} /> : null}
            <div className={styles.body} dangerouslySetInnerHTML={{ __html: html }} />
            <a className="btn btn-ghost" href="/blog/">Volver al blog</a>
          </div>
        </div>
      </article>
      <Closing locale="es" />
    </>
  );
}
