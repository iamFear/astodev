export const salesEmail = 'ventas@astodev.com';

const emailSubject = '🚀 Hablemos de mi proyecto | Astodev';
const emailBody = [
  'Hola, equipo de Astodev 👋',
  '',
  'Me gustaría conversar sobre un proyecto y conocer sus servicios.',
  '',
  'Mi nombre: ',
  'Empresa: ',
  'Proyecto o necesidad: ',
  '',
  '¿Podemos agendar una llamada? 📅',
  '',
  '¡Gracias!',
].join('\r\n');

export const salesEmailUrl = `mailto:${salesEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

const emailSubjectEn = '🚀 Let’s talk about my project | Astodev';
const emailBodyEn = [
  'Hi, Astodev team 👋',
  '',
  'I would like to talk about a project and learn about your services.',
  '',
  'My name: ',
  'Company: ',
  'Project or need: ',
  '',
  'Can we schedule a call? 📅',
  '',
  'Thank you!',
].join('\r\n');

export const salesEmailUrlEn = `mailto:${salesEmail}?subject=${encodeURIComponent(emailSubjectEn)}&body=${encodeURIComponent(emailBodyEn)}`;
