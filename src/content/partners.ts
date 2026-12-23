import type { Locale } from '../i18n/config';

export const commissionRate = 0.15;

export const projectValue: Record<Locale, { min: number; max: number; step: number; initial: number }> = {
  es: { min: 500_000, max: 10_000_000, step: 100_000, initial: 2_000_000 },
  en: { min: 150, max: 3_000, step: 50, initial: 600 },
};
