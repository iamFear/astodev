// Solo para componentes de servidor: los de cliente reciben sus textos como propiedades.
import type { Locale } from './config';
import en from './en';
import es from './es';

export type { Dictionary } from './types';

export const getDictionary = (locale: Locale) => (locale === 'es' ? es : en);
