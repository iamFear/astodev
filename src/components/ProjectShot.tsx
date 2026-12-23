import type { Project } from '../content/projects';

interface Props {
  project: Project;
  alt: string;
  sizes: string;
  eager?: boolean;
}

export default function ProjectShot({ project, alt, sizes, eager }: Props) {
  const set = (type: 'avif' | 'webp') => `/img/projects/${project.id}-720.${type} 720w, /img/projects/${project.id}-1440.${type} 1440w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={`/img/projects/${project.id}-1440.webp`} width={1440} height={900} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  );
}
