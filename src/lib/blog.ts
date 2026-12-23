import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { toJsxRuntime } from 'hast-util-to-jsx-runtime';
import type { ReactNode } from 'react';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

const blogDir = join(process.cwd(), 'src/content/blog');
const blockedTags = ['script', 'iframe', 'object', 'embed', 'form', 'input', 'style'];

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: Date;
  author: string;
  image?: string;
  tags: string[];
  body: string;
}

export const normalizeSlug = (value: string) => value.normalize('NFC');

function readPost(file: string): Post & { draft: boolean } {
  const { data, content } = matter(readFileSync(join(blogDir, file), 'utf8'));
  const slug = normalizeSlug(file.replace(/\.md$/, '')).toLowerCase().trim().replace(/\s+/g, '-');
  const date = new Date(data.date);
  if (!data.title || !data.description || Number.isNaN(date.valueOf())) {
    throw new Error(`Faltan title, description o date en ${file}`);
  }
  if (data.image && !/img\/blog\/.+\.(jpg|jpeg|png|webp)$/i.test(String(data.image))) {
    throw new Error(`Imagen debe estar en /img/blog/ y ser jpg, png o webp: ${file}`);
  }
  return {
    slug,
    title: String(data.title),
    description: String(data.description).trim(),
    date,
    author: data.author ? String(data.author) : 'Astodev',
    image: data.image ? `/${String(data.image).replace(/^\/?(public\/)?/, '')}` : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    body: content,
  };
}

export function getPosts(): Post[] {
  return readdirSync(blogDir)
    .filter((file) => file.endsWith('.md'))
    .map(readPost)
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

export async function renderMarkdown(markdown: string): Promise<ReactNode> {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, {
      ...defaultSchema,
      tagNames: (defaultSchema.tagNames ?? []).filter((tag) => !blockedTags.includes(tag)),
    })
    .use(rehypeSlug);
  const tree = await processor.run(processor.parse(markdown));
  // Las celdas alineadas conservan el atributo align, como en el HTML del Markdown.
  return toJsxRuntime(tree, { Fragment, jsx, jsxs, tableCellAlignToStyle: false });
}

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('es-CO', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
