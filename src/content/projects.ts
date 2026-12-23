// Datos sin idioma de los proyectos; los textos están en el diccionario.
export type ProjectId = 'driven' | 'regenerate' | 'wellview' | 'energy' | 'hotel';

export interface Project {
  id: ProjectId;
  website: string;
  repository?: string;
}

export const projects: Project[] = [
  { id: 'driven', website: 'https://driven.com.co/' },
  { id: 'regenerate', website: 'https://regenerate-colombia.netlify.app', repository: 'https://github.com/iamFear/regenerate-colombia' },
  { id: 'wellview', website: 'https://wellview-care.netlify.app' },
  { id: 'energy', website: 'https://eficiencia-energetica-aplicada.vercel.app', repository: 'https://github.com/iamFear/eficiencia-energetica-aplicada' },
  { id: 'hotel', website: 'https://hotelcampestrereal.com/' },
];
