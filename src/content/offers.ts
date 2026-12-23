// Única fuente de precios del sitio. Ninguna cifra se escribe a mano en una página.
// price: pesos colombianos. usd: dólares enteros, fijados a mano (no se convierten).
import type { Locale } from '../i18n/config';
import { formatMoney } from '../i18n/format';

export type OfferGroup = 'ia' | 'gestion' | 'web';

export type OfferId =
  | 'chatbot'
  | 'agente-comercial'
  | 'asistente-interno'
  | 'gestion-comercial'
  | 'crm'
  | 'erp'
  | 'software'
  | 'automatizacion'
  | 'web'
  | 'tienda';

export interface Offer {
  id: OfferId;
  group: OfferGroup;
  anchor: string;
  price: number;
  usd: number;
}

export const offers: Offer[] = [
  { id: 'chatbot', group: 'ia', anchor: 'ia', price: 590_000, usd: 170 },
  { id: 'agente-comercial', group: 'ia', anchor: 'ia', price: 1_150_000, usd: 340 },
  { id: 'asistente-interno', group: 'ia', anchor: 'ia', price: 1_150_000, usd: 340 },
  { id: 'gestion-comercial', group: 'gestion', anchor: 'crm', price: 1_740_000, usd: 510 },
  { id: 'crm', group: 'gestion', anchor: 'crm', price: 1_150_000, usd: 340 },
  { id: 'erp', group: 'gestion', anchor: 'erp', price: 1_150_000, usd: 340 },
  { id: 'software', group: 'gestion', anchor: 'software', price: 1_150_000, usd: 340 },
  { id: 'automatizacion', group: 'web', anchor: 'automatizacion', price: 650_000, usd: 190 },
  { id: 'web', group: 'web', anchor: 'web', price: 415_000, usd: 120 },
  { id: 'tienda', group: 'web', anchor: 'ecommerce', price: 1_300_000, usd: 380 },
];

export const offerGroups: OfferGroup[] = ['ia', 'gestion', 'web'];

export const mainOffer = { id: 'sistema', anchor: 'sistema', price: 1_450_000, usd: 420 } as const;

export const monthly = [
  { id: 'care', price: 145_000, usd: 45 },
  { id: 'growth', price: 375_000, usd: 110 },
] as const;

export function priceOf(locale: Locale, item: { price: number; usd: number }): string {
  return formatMoney(locale, locale === 'es' ? item.price : item.usd);
}

export function getOffer(id: OfferId): Offer {
  const offer = offers.find((item) => item.id === id);
  if (!offer) throw new Error(`Oferta desconocida: ${id}`);
  return offer;
}
