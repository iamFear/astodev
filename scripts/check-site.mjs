// Verifica el sitio exportado en out/ contra el documento de diseño.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'out');
const errors = [];
const fail = (message) => errors.push(message);

const slugify = (name) => name.replace(/\.md$/, '').normalize('NFC').toLowerCase().trim().replace(/\s+/g, '-');
const blogDir = join(root, 'src/content/blog');
const posts = readdirSync(blogDir)
  .filter((file) => file.endsWith('.md'))
  .filter((file) => !/^draft:\s*true\s*$/m.test(readFileSync(join(blogDir, file), 'utf8')))
  .map(slugify);

// Cada página existe en los dos idiomas, con las mismas anclas.
const bilingual = [
  { es: '/', en: '/en/', anchors: [] },
  { es: '/servicios/', en: '/en/services/', anchors: ['web', 'software', 'automatizacion', 'ecommerce', 'integraciones', 'consultoria', 'ia', 'crm', 'erp'] },
  { es: '/proyectos/', en: '/en/work/', anchors: ['driven', 'regenerate', 'wellview', 'energy', 'hotel'] },
  { es: '/precios/', en: '/en/pricing/', anchors: ['sistema', 'web', 'automatizacion', 'ecommerce', 'software', 'recurrente'] },
  { es: '/nosotros/', en: '/en/about/', anchors: ['daniel-burgoa'] },
  { es: '/partners/', en: '/en/partners/', anchors: [] },
  { es: '/contacto/', en: '/en/contact/', anchors: [] },
  { es: '/gracias/', en: '/en/thanks/', anchors: [], noindex: true },
  { es: '/gracias-partner/', en: '/en/thanks-partner/', anchors: [], noindex: true },
];
const routes = {
  ...Object.fromEntries(bilingual.flatMap(({ es, en, anchors }) => [[es, anchors], [en, anchors]])),
  '/blog/': [],
  ...Object.fromEntries(posts.map((slug) => [`/blog/${slug}/`, []])),
  '/404.html': [],
  '/admin/': [],
};
const isEnglish = (route) => route.startsWith('/en/');

if (!existsSync(out)) {
  console.error('No existe out/. Ejecuta primero: npm run build');
  process.exit(1);
}

const fileFor = (path) => {
  const clean = path.normalize('NFC');
  return join(out, clean.endsWith('/') ? `${clean}index.html` : clean);
};

const decodeEntities = (text) =>
  text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;|&#160;/g, ' ');

const stripNonContent = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
const visibleText = (html) =>
  decodeEntities(
    stripNonContent(html)
      .replace(/<[!]--[\s\S]*?-->/g, '')
      .replace(/<head\b[\s\S]*?<\/head>/i, '')
      .replace(/<[^>]+>/g, ' '),
  ).replace(/\s+/g, ' ');

const attrs = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([a-zA-Z_:][-\w:.]*)(?:\s*=\s*"([^"]*)")?/g)].slice(1).map((m) => [m[1].toLowerCase(), decodeEntities(m[2] ?? '')]),
  );
// Se buscan todas las etiquetas y se compara el nombre, sin armar expresiones con variables.
const tags = (html, name) =>
  [...stripNonContent(html).matchAll(/<(\w+)\b(?:"[^"]*"|[^>"])*>/g)].filter((m) => m[1].toLowerCase() === name).map((m) => attrs(m[0]));
const idsOf = (html) => new Set([...stripNonContent(html).matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]));

// 1. Rutas y anclas
const pages = new Map();
for (const [route, anchors] of Object.entries(routes)) {
  const file = fileFor(route);
  if (!existsSync(file)) {
    fail(`Falta la ruta ${route}`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  pages.set(route, html);
  const ids = idsOf(html);
  for (const anchor of anchors) {
    if (!ids.has(anchor)) fail(`Falta el ancla ${route}#${anchor}`);
  }
}

// 2. Enlaces y recursos internos
for (const [route, html] of pages) {
  if (route === '/admin/') continue;
  const references = [
    ...tags(html, 'a').map((a) => a.href),
    ...tags(html, 'link').map((a) => a.href),
    ...tags(html, 'img').flatMap((a) => [a.src, ...(a.srcset ?? '').split(',').map((s) => s.trim().split(' ')[0])]),
    ...tags(html, 'source').flatMap((a) => (a.srcset ?? '').split(',').map((s) => s.trim().split(' ')[0])),
    ...tags(html, 'script').map((a) => a.src),
  ].filter(Boolean);
  for (const reference of references) {
    const url = new URL(reference, new URL(encodeURI(route), 'https://astodev.com'));
    if (url.origin !== 'https://astodev.com') continue;
    const path = decodeURIComponent(url.pathname).normalize('NFC');
    let file = fileFor(path);
    if (existsSync(file) && statSync(file).isDirectory()) {
      fail(`${route}: enlace sin barra final ${reference}`);
      continue;
    }
    if (!existsSync(file)) {
      fail(`${route}: enlace interno roto ${reference}`);
      continue;
    }
    const hash = decodeURIComponent(url.hash.slice(1));
    if (hash && file.endsWith('.html') && !idsOf(readFileSync(file, 'utf8')).has(hash)) {
      fail(`${route}: ancla inexistente ${reference}`);
    }
  }
}

// 3. Metadatos y un único h1
for (const [route, html] of pages) {
  if (route === '/admin/') continue;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title?.trim()) fail(`${route}: falta <title>`);
  const description = tags(html, 'meta').find((m) => m.name === 'description')?.content;
  if (!description?.trim()) fail(`${route}: falta la descripción`);
  const canonical = tags(html, 'link').find((l) => l.rel === 'canonical')?.href;
  if (route !== '/404.html') {
    const expected = `https://astodev.com${encodeURI(route)}`;
    if (!canonical) fail(`${route}: falta la canónica`);
    else if (encodeURI(decodeURI(canonical)) !== expected) fail(`${route}: canónica inesperada ${canonical}`);
  }
  const h1 = tags(html, 'h1').length;
  if (h1 !== 1) fail(`${route}: debe tener un único <h1> y tiene ${h1}`);
  const pair = bilingual.find((item) => item.es === route || item.en === route);
  if (pair?.noindex && !tags(html, 'meta').some((m) => m.name === 'robots' && m.content.includes('noindex'))) {
    fail(`${route}: debe llevar noindex`);
  }
}

// 4. Idiomas: lang, hreflang recíprocos, imagen social y selector
const absolute = (path) => `https://astodev.com${path}`;
for (const [route, html] of pages) {
  if (route === '/admin/') continue;
  const lang = tags(html, 'html')[0]?.lang;
  const expected = isEnglish(route) ? 'en' : 'es-CO';
  if (lang !== expected) fail(`${route}: lang debe ser ${expected} y es ${lang}`);

  const pair = bilingual.find((item) => item.es === route || item.en === route);
  const alternates = Object.fromEntries(tags(html, 'link').filter((l) => l.rel === 'alternate' && l.hreflang).map((l) => [l.hreflang, l.href]));
  if (pair) {
    const wanted = { es: absolute(pair.es), en: absolute(pair.en), 'x-default': absolute(pair.es) };
    for (const [code, href] of Object.entries(wanted)) {
      if (alternates[code] !== href) fail(`${route}: hreflang ${code} debe apuntar a ${href} (es ${alternates[code] ?? 'ninguno'})`);
    }
    const image = tags(html, 'meta').find((m) => m.property === 'og:image')?.content;
    const social = absolute(isEnglish(route) ? '/astodev-social-en.png' : '/astodev-social.png');
    if (image !== social) fail(`${route}: og:image debe ser ${social} y es ${image}`);
  }
  if (route !== '/404.html') {
    const links = tags(html, 'a').filter((a) => a.hreflang);
    const targets = { es: pair?.es ?? (route.startsWith('/blog/') ? route : '/'), en: pair?.en ?? '/en/' };
    for (const [code, target] of Object.entries(targets)) {
      if (!links.some((a) => a.hreflang === code && a.lang === code && a['aria-label'] && decodeURI(a.href) === target)) {
        fail(`${route}: el selector de idioma no apunta a ${target} (${code})`);
      }
    }
  }
}
const notFound = pages.get('/404.html') ?? '';
for (const href of ['/', '/en/']) {
  if (!tags(notFound, 'a').some((a) => a.href === href)) fail(`/404.html: falta el enlace a ${href}`);
}

// 5. Formularios
const checkForm = (route, name, action, locale, fields) => {
  const html = pages.get(route);
  if (!html) return [];
  const body = [...stripNonContent(html).matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/gi)]
    .map((m) => m[0])
    .find((form) => [...form.slice(0, form.indexOf('>')).matchAll(/\sname="([^"]*)"/gi)].some((m) => m[1].toLowerCase() === name));
  if (!body) {
    fail(`${route}: falta el formulario ${name}`);
    return [];
  }
  const form = tags(body, 'form')[0];
  if (form.method?.toUpperCase() !== 'POST') fail(`${route}: el formulario debe usar POST`);
  if (form.action !== action) fail(`${route}: action debe ser ${action}`);
  if (form['data-netlify'] !== 'true') fail(`${route}: falta data-netlify="true"`);
  if (form['netlify-honeypot'] !== 'bot-field') fail(`${route}: falta netlify-honeypot="bot-field"`);
  const controls = [...tags(body, 'input'), ...tags(body, 'select'), ...tags(body, 'textarea')];
  if (!controls.some((c) => c.type === 'hidden' && c.name === 'form-name' && c.value === name)) fail(`${route}: falta form-name oculto`);
  if (!controls.some((c) => c.type === 'hidden' && c.name === 'idioma' && c.value === locale)) fail(`${route}: falta idioma=${locale} oculto`);
  for (const field of ['bot-field', 'idioma', ...fields]) {
    if (!controls.some((c) => c.name === field)) fail(`${route}: falta el campo ${field}`);
  }
  return controls.map((c) => c.name).filter(Boolean);
};
const forms = [
  { name: 'contacto', pages: ['/contacto/', '/en/contact/'], actions: ['/gracias/', '/en/thanks/'], fields: ['nombre', 'empresa', 'email', 'necesidad', 'proyecto', 'presupuesto'] },
  { name: 'partners', pages: ['/partners/', '/en/partners/'], actions: ['/gracias-partner/', '/en/thanks-partner/'], fields: ['nombre', 'whatsapp', 'email', 'ocupacion', 'origen'] },
];
for (const { name, pages: [es, en], actions, fields } of forms) {
  const spanish = checkForm(es, name, actions[0], 'es', fields);
  const english = checkForm(en, name, actions[1], 'en', fields);
  if (spanish.join() !== english.join()) fail(`El formulario ${name} no tiene los mismos campos en los dos idiomas`);
}

// El WhatsApp vive en la cabecera: no hay botón flotante.
for (const [route, html] of pages) {
  if (route === '/admin/' || route === '/404.html') continue;
  const links = tags(html, 'a').filter((a) => a.href?.startsWith('https://wa.me/') && /WhatsApp/.test(a['aria-label'] ?? ''));
  if (links.length !== 1) fail(`${route}: debe haber un solo icono de WhatsApp (hay ${links.length})`);
}
if (existsSync(join(root, 'src/components/WhatsAppButton.tsx'))) fail('El botón flotante de WhatsApp no debe existir');

// Make recibe las mismas opciones de «necesidad» en los dos idiomas.
const needOptions = (route) => {
  const select = stripNonContent(pages.get(route) ?? '').match(/<select\b[^>]*name="necesidad"[\s\S]*?<\/select>/)?.[0] ?? '';
  return [...select.matchAll(/<option\b([^>]*)>([^<]*)<\/option>/g)].map((m) => decodeEntities(m[1].match(/value="([^"]*)"/)?.[1] ?? m[2]));
};
if (!needOptions('/contacto/').length || needOptions('/contacto/').join('|') !== needOptions('/en/contact/').join('|')) {
  fail('/en/contact/: los valores de «necesidad» deben ser los textos en español');
}

// 6. Cifras retiradas, precios e idioma del texto
const offersSource = readFileSync(join(root, 'src/content/offers.ts'), 'utf8');
const figures = (key) =>
  [...offersSource.matchAll(/\b(price|usd):\s*([\d_]+)/g)].filter((m) => m[1] === key).map((m) => Number(m[2].replace(/_/g, '')));
const prices = { es: new Set(figures('price')), en: new Set(figures('usd')) };
if (prices.es.size === 0 || figures('usd').length !== figures('price').length) fail('offers.ts: cada precio necesita price y usd');
// Valores de la calculadora de partners (no son precios de la oferta).
const partnerValues = { es: new Set([500000, 10000000, 2000000, 300000]), en: new Set([150, 3000, 600, 90]) };
// Rangos del presupuesto en el formulario de contacto.
const budgetRanges = {
  es: /Menos de \$1M|\$1M – \$3M|\$3M – \$10M|Más de \$10M/g,
  en: /Under US\$300|US\$300 – US\$900|US\$900 – US\$3,000|Over US\$3,000/g,
};
const spanishWords = /(?<![\p{L}@.])(desde|para|con|una|tus|del|los|las|por|sin|y|más|cómo|qué|gratis|diagnóstico|precios|servicios|proyectos|nosotros|contacto|enviar|empresa|ejemplo|gracias|página|cliente|negocio)(?![\p{L}@.])/giu;

for (const [route, html] of pages) {
  if (route === '/admin/' || route === '/404.html' || route.startsWith('/blog/')) continue;
  const locale = isEnglish(route) ? 'en' : 'es';
  const meta = tags(html, 'meta').map((m) => m.content ?? '').join(' ');
  const labels = [...stripNonContent(html).matchAll(/<(?!a\b[^>]*\slang="es")[^>]*>/g)]
    .flatMap((m) => [...m[0].matchAll(/\s(?:alt|aria-label|placeholder|aria-valuetext)="([^"]*)"/g)].map((a) => decodeEntities(a[1])))
    .join(' ');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  let text = `${title} ${visibleText(html)} ${meta} ${labels}`;

  const stat = text.match(/(?<!\d)(60|35|80)\s?%/);
  if (stat) fail(`${route}: aparece la cifra retirada ${stat[0]}`);
  if (locale === 'en') {
    const words = [...new Set([...text.matchAll(spanishWords)].map((m) => m[1]))];
    if (words.length) fail(`${route}: texto en español: ${words.join(', ')}`);
    if (/\bCOP\b|colombian pesos|(?<!US)\$\s?\d/i.test(text)) fail(`${route}: aparecen precios en pesos`);
    if (/fixed price/i.test(text)) fail(`${route}: aparece «Fixed price»`);
    if (/US\$\s?[\d,]*\d\.\d/.test(text)) fail(`${route}: importe en dólares con decimales`);
  } else if (/US\$|\bUSD\b/.test(text)) {
    fail(`${route}: aparecen dólares en una página en español`);
  }

  text = text.replace(budgetRanges[locale], '');
  for (const match of text.matchAll(/\$\s?(\d[\d.,]*)\s?(M\b|K\b|millones)?/g)) {
    const digits = match[1].replace(/[.,]+$/, '');
    const value = Number(digits.replace(/[.,]/g, '')) * (match[2] === 'M' || match[2] === 'millones' ? 1e6 : match[2] === 'K' ? 1e3 : 1);
    const allowed = prices[locale].has(value) || (/partners\/$/.test(route) && partnerValues[locale].has(value));
    if (!allowed) fail(`${route}: precio que no sale de offers.ts: ${match[0].trim()}`);
  }
}

// Toda la lista de precios está en cada idioma y siempre con «Desde» / «From».
for (const [locale, page, prefix, symbol] of [['es', '/precios/', 'Desde', '$'], ['en', '/en/pricing/', 'From', 'US$']]) {
  const text = visibleText(pages.get(page) ?? '');
  for (const value of prices[locale]) {
    const amount = `${symbol}${new Intl.NumberFormat(locale === 'es' ? 'es-CO' : 'en-US').format(value)}`;
    if (!text.includes(`${prefix} ${amount}`)) fail(`${page}: falta «${prefix} ${amount}»`);
  }
}
for (const route of ['/', '/servicios/', '/precios/', '/en/', '/en/services/', '/en/pricing/']) {
  const prefix = isEnglish(route) ? 'From ' : 'Desde ';
  const amounts = isEnglish(route) ? /(?<!From )US\$\d[\d.,]*/g : /(?<!Desde )\$\d[\d.,]*/g;
  const bare = visibleText(pages.get(route) ?? '').match(amounts);
  if (bare) fail(`${route}: precio sin «${prefix.trim()}»: ${bare.join(', ')}`);
}

// 7. Netlify
const netlify = readFileSync(join(root, 'netlify.toml'), 'utf8');
if (!/^\s*publish\s*=\s*"out"/m.test(netlify)) fail('netlify.toml no publica out');
const mainCsp = netlify.match(/for = "\/\*"[\s\S]*?Content-Security-Policy = "([^"]*)"/)?.[1] ?? '';
const connect = mainCsp.match(/connect-src ([^;]*)/)?.[1] ?? '';
if (!connect.includes('https://hook.us2.make.com')) fail('netlify.toml no permite Make en connect-src');

// 8. Sitemap y robots
for (const file of ['sitemap.xml', 'robots.txt']) {
  if (!existsSync(join(out, file))) fail(`Falta ${relative(root, join(out, file))}`);
}
if (existsSync(join(out, 'sitemap.xml'))) {
  const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8');
  for (const route of Object.keys(routes)) {
    if (/gracias|thanks|404|admin/.test(route)) continue;
    if (!sitemap.includes(`<loc>https://astodev.com${encodeURI(route)}</loc>`)) fail(`sitemap.xml no incluye ${route}`);
  }
  if (!sitemap.includes('hreflang="x-default"')) fail('sitemap.xml no declara los idiomas alternos');
}

if (errors.length) {
  console.error(`check-site: ${errors.length} problema(s)\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`check-site: ${pages.size} páginas correctas`);
