import { useEffect, useRef, useState, type FormEvent } from 'react';

const webhookUrl = 'https://hook.us2.make.com/h3jfob24c4o7cix6oqs3rixsw0x3g0g7';
const timeoutMs = 6000;

export function useFormDelivery(action: string) {
  const [sending, setSending] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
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

  return { sending, submit };
}
