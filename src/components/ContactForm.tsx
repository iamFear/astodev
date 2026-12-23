'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Locale } from '../i18n/config';
import type { Dictionary } from '../i18n/types';
import { ButtonMark } from './Button';
import styles from './Form.module.css';

const webhookUrl = 'https://hook.us2.make.com/h3jfob24c4o7cix6oqs3rixsw0x3g0g7';
const timeoutMs = 6000;

// ?servicio=<id> preselecciona la necesidad (posición en la lista, igual en ambos idiomas).
const serviceNeeds: Record<string, number> = {
  chatbot: 0,
  'agente-comercial': 0,
  'asistente-interno': 0,
  sistema: 0,
  ia: 0,
  'gestion-comercial': 1,
  crm: 1,
  erp: 2,
  software: 3,
  automatizacion: 4,
  integraciones: 4,
  web: 5,
  tienda: 6,
  ecommerce: 6,
  consultoria: 7,
};

interface Props {
  locale: Locale;
  action: string;
  t: Dictionary['form'];
  // Valor enviado por cada necesidad: en ambos idiomas, el texto en español.
  needValues: Dictionary['form']['needs'];
}

export default function ContactForm({ locale, action, t, needValues }: Props) {
  const need = useRef<HTMLSelectElement>(null);
  const [sending, setSending] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    const index = serviceNeeds[new URLSearchParams(window.location.search).get('servicio') ?? ''];
    if (index !== undefined && need.current) need.current.selectedIndex = index;
    const restore = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      busy.current = false;
      setSending(false);
    };
    window.addEventListener('pageshow', restore);
    return () => window.removeEventListener('pageshow', restore);
  }, []);

  // Primero el webhook; si no responde bien, envío nativo a Netlify. El mensaje nunca se pierde.
  async function submit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('bot-field')) return;
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setSending(true);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(webhookUrl, { method: 'POST', body: data, signal: controller.signal });
      if (!response.ok) throw new Error(`Respuesta ${response.status}`);
      window.location.assign(action);
    } catch {
      HTMLFormElement.prototype.submit.call(form);
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <form name="contacto" method="POST" action={action} data-netlify="true" netlify-honeypot="bot-field" className={styles.form} onSubmit={submit}>
      <input type="hidden" name="form-name" value="contacto" />
      <input type="hidden" name="idioma" value={locale} />
      <p className={styles.honeypot} aria-hidden="true">
        <label>{t.honeypot} <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <div className={styles.pair}>
        <div className={styles.field}>
          <label htmlFor="nombre">{t.name}</label>
          <input type="text" id="nombre" name="nombre" autoComplete="name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="empresa">{t.company} <span>{t.optional}</span></label>
          <input type="text" id="empresa" name="empresa" autoComplete="organization" />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="email">{t.email}</label>
        <input type="email" id="email" name="email" autoComplete="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor="necesidad">{t.need}</label>
        <select id="necesidad" name="necesidad" ref={need}>
          {t.needs.map((item, index) => (
            <option key={item} value={needValues[index]}>{item}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="proyecto">{t.project}</label>
        <textarea id="proyecto" name="proyecto" rows={4} placeholder={t.projectPlaceholder} />
      </div>
      <div className={styles.field}>
        <label htmlFor="presupuesto">{t.budget}</label>
        <select id="presupuesto" name="presupuesto" defaultValue={t.budgets[t.budgets.length - 1]}>
          {t.budgets.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={sending} aria-busy={sending}>
        {sending ? t.sending : t.submit}
        <ButtonMark />
      </button>
    </form>
  );
}
