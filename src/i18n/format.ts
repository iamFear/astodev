import type { Locale } from './config';

const numbers: Record<Locale, Intl.NumberFormat> = {
  es: new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }),
};

// Español en pesos colombianos; inglés en dólares enteros.
export function formatMoney(locale: Locale, value: number): string {
  return `${locale === 'es' ? '$' : 'US$'}${numbers[locale].format(value)}`;
}
