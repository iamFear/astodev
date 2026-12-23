import { salesEmail, salesEmailUrl, salesEmailUrlEn } from '../config/contact';
import type { Locale } from '../i18n/config';

export { salesEmail };

export const siteUrl = 'https://astodev.com';
export const phone = '+57 305 255 0729';
export const instagramUrl = 'https://www.instagram.com/astodev.tech/';
export const linkedinUrl = 'https://www.linkedin.com/company/146606682/';

const whatsapp = (message: string) => `https://wa.me/573052550729?text=${encodeURIComponent(message)}`;

export const whatsappUrl: Record<Locale, string> = {
  es: whatsapp('Hola, me gustaría hablar sobre un proyecto con Astodev.'),
  en: whatsapp('Hi, I would like to talk about a project with Astodev.'),
};

// El QR de /tarjeta/ codifica esta URL (ver cardQr.ts).
export const cardWhatsappUrl = whatsapp('Hola, vi la tarjeta de Astodev y quiero hablar de un proyecto.');

export const emailUrl: Record<Locale, string> = { es: salesEmailUrl, en: salesEmailUrlEn };
