# Rediseño de Astodev: diseño y plan de construcción

Fecha: 2026-12-22. Dirección, paleta y logo 2 aprobados por el propietario. El repositorio es público: no escribir aquí costos, márgenes ni datos del vault.

## Objetivo

Que un dueño de negocio en Colombia entienda en segundos qué construye Astodev, vea cuánto cuesta y pida un diagnóstico. Astodev es una empresa de consultoría, desarrollo de software e inteligencia artificial en Medellín.

**No hacer:** inventar métricas, clientes, testimonios, premios o alianzas; copiar a Accenture; abrir con un chat de WhatsApp simulado (lo hacen casi todos los competidores); sacrificar velocidad por animación; bloquear la entrada con un preloader.

## Enfoque técnico

| Opción | A favor | En contra |
| --- | --- | --- |
| **Next.js con exportación estática en Netlify (elegida)** | Rápido, conserva Netlify Forms, Decap CMS y las URL | Sin funciones de servidor, que hoy no hacen falta |
| Next.js con servidor en Netlify | Permite API propias | Netlify Forms exige otra configuración; más piezas que fallan |
| Mudarse a Vercel | Integración nativa | Obliga a rehacer formularios, CMS y dominio |

Next.js 16 (App Router, TypeScript), React, `gsap` + `@gsap/react` con ScrollTrigger. `lenis` solo en escritorio. CSS propio con variables (global + CSS Modules), sin Tailwind ni librería de componentes.

## Marca

| Token | Valor | Uso |
| --- | --- | --- |
| `--ink` | `#0B0712` | Fondo principal y texto sobre verde o claro |
| `--grape` | `#2A1245` | Superficies profundas |
| `--violet` | `#8B1EFF` | Color de marca, bloques grandes. Texto blanco encima (5,63:1) |
| `--neon` | `#7DFF3A` | Solo acción principal y estado activo. Siempre con texto `--ink`. Nunca sobre blanco |
| `--mist` | `#F6F3FB` | Fondo claro y texto sobre oscuro |
| `--muted` | `#B9AFC8` | Texto secundario sobre `--ink` |
| `--line` | `#3A2D4D` | Bordes sobre oscuro |

- El morado no se usa como texto pequeño sobre `--ink` (3,54:1): solo en bloques o texto grande.
- Titulares: **Bricolage Grotesque** (600–700). Texto e interfaz: **Geist** (400–500). No hay tercera tipografía. Cifras con `font-variant-numeric: tabular-nums`.
- **Símbolo (logo 2), geometría exacta en 100×100:** cuadrado morado `x10 y10 54×54 rx10`; cuadrado verde `x36 y36 54×54 rx10`; intersección `x36 y36 28×28` sin radio en `--ink`. Idea: tu negocio (morado) y el sistema que construimos (verde); donde se cruzan, trabaja.
- Nombre: «Astodev» en texto corrido; `astodev` en minúsculas en el logotipo, Bricolage Grotesque 700, `letter-spacing: -0.02em`.

## Referencias del propietario y qué tomamos

- [dejongm.com](https://dejongm.com/): titular gigante que se revela por líneas; proyectos con captura grande.
- [miscstudio.nl](https://miscstudio.nl/): el símbolo como imagen principal; precios visibles.
- [aaapulse.com](https://aaapulse.com/en): tablero de ejemplo rotulado como datos de muestra.
- [wellspin.design](https://wellspin.design/), [byintention.de](https://byintention.de/): sobriedad, un acento, mucho aire.
- [meraia.it](https://meraia.it/en/): alternativa completa sin movimiento.

Se toma la estructura, no su estética ni su código.

## Oferta y precios públicos (español: COP, «desde»; inglés: ver Idiomas)

Única fuente en código: `src/content/offers.ts`. Ninguna cifra se escribe a mano en una página.

| id | Nombre | Precio | Descripción | Incluye |
| --- | --- | ---: | --- | --- |
| `chatbot` | Chatbot con IA | 590.000 | Responde a tus clientes con la información de tu negocio y pasa la conversación a una persona cuando hace falta. | 1 canal: WhatsApp o web · Hasta 30 temas o preguntas · Captura de datos de contacto · Aviso a tu equipo |
| `agente-comercial` | Agente comercial con IA | 1.150.000 | Entiende qué busca cada persona, consulta tu catálogo y agenda o prepara la cotización. | 1 canal · Catálogo o servicios conectados · Agenda o borrador de cotización · Registro en tu CRM u hoja de cálculo |
| `asistente-interno` | Asistente interno con IA | 1.150.000 | Tu equipo pregunta y recibe la respuesta desde tus propios documentos, con la fuente a la vista. | Hasta 100 documentos · Respuestas con fuente · Acceso por usuario · Pruebas con preguntas reales |
| `gestion-comercial` | Sistema de gestión comercial con IA | 1.740.000 | CRM, cotizaciones, seguimientos y chatbot en un solo lugar. | CRM con embudo de ventas · Chatbot en 1 canal · Cotizaciones y recordatorios · Panel de ventas |
| `crm` | CRM personalizado | 1.150.000 | Tus clientes, oportunidades y seguimientos, organizados como vende tu equipo. | Hasta 5 usuarios · Contactos y embudo · Tareas y recordatorios · Panel de resultados |
| `erp` | ERP personalizado | 1.150.000 (primer módulo) | Empieza por el módulo que más te urge y suma los demás cuando los necesites. | Inventario, compras, ventas o cartera · Usuarios y permisos · Importación desde Excel · Conexión con tu proveedor de facturación electrónica, si ofrece API |
| `software` | Software a medida | 1.150.000 | Portales, reservas, tableros y aplicaciones internas para procesos que nadie más resuelve. | Alcance definido por escrito · Usuarios y base de datos · Panel de administración · Pruebas y puesta en marcha |
| `automatizacion` | Automatización de un proceso | 650.000 | Una tarea repetitiva deja de depender de copiar, pegar y recordar. | 1 flujo · Hasta 3 herramientas conectadas · Avisos por correo o WhatsApp · Pruebas y documentación |
| `web` | Página web profesional | 415.000 | Una página clara y rápida, hecha para que te escriban. | Hasta 5 secciones · Diseño para celular · Formulario y WhatsApp · SEO técnico |
| `tienda` | Tienda online | 1.300.000 | Tu catálogo listo para vender, cobrar y administrar. | Tienda en Shopify · Hasta 30 productos · Pagos y envíos · Capacitación |

**Oferta principal, `sistema`: «Ningún cliente se pierde», desde 1.450.000.** Incluye: página con un solo objetivo (que te escriban o agenden); chatbot con IA en un canal; registro de cada contacto con su origen; aviso inmediato a quien atiende; enlace de agendamiento; panel mensual de contactos atendidos y perdidos.
Garantía, texto exacto: «Si en 30 días el panel no registra cada contacto que llega por los canales conectados, seguimos trabajando sin costo hasta que lo haga o te devolvemos el dinero.»

**Mensuales:** Astodev Care desde 145.000/mes (alojamiento, soporte de hasta 1 hora y reporte mensual). Astodev Growth desde 375.000/mes (mejoras continuas, SEO y campañas; la inversión en anuncios va aparte).

**Condiciones, visibles junto a los precios:** «Precios de partida en pesos colombianos. El precio final se confirma por escrito después del diagnóstico. Dominio, licencias, y consumo de WhatsApp e IA se cobran aparte, a costo, y se informan antes.» Pago: 50 % al iniciar y 50 % al entregar. Diagnóstico gratis en 48 horas hábiles.

## Idiomas: español e inglés

Pedido por el propietario el 2026-12-22: botón para alternar entre español e inglés; en inglés, los precios van en USD, en dólares enteros.

**Precios en USD: enteros, sin decimales.** Se escriben en `offers.ts` como un segundo campo. No se convierten en vivo ni se calculan desde los pesos. Referencia al fijarlos: TRM oficial de 3.472,70 (2026-12-23), redondeando hacia arriba.

| id | USD | id | USD |
| --- | ---: | --- | ---: |
| `chatbot` | 170 | `automatizacion` | 190 |
| `agente-comercial` | 340 | `web` | 120 |
| `asistente-interno` | 340 | `tienda` | 380 |
| `gestion-comercial` | 510 | `sistema` | 420 |
| `crm` | 340 | `care` | 45 / month |
| `erp` (first module) | 340 | `growth` | 110 / month |
| `software` | 340 | | |

- Formato: `From US$340`, equivalente al «desde» del español. Siempre entero, sin decimales. No usar «Fixed price».
- Condiciones en inglés: «Starting prices in US dollars. The final price is confirmed in writing after the assessment. Domain, licenses, and WhatsApp and AI usage are billed separately, at cost, and we tell you beforehand.»
- El español muestra solo COP con «desde»; el inglés, solo USD. Nunca las dos monedas juntas.

**Rutas.** El español conserva todas sus URL. El inglés vive en `/en/`:

| Español | Inglés |
| --- | --- |
| `/` | `/en/` |
| `/servicios/` | `/en/services/` |
| `/proyectos/` | `/en/work/` |
| `/precios/` | `/en/pricing/` |
| `/nosotros/` | `/en/about/` |
| `/partners/` | `/en/partners/` |
| `/contacto/` | `/en/contact/` |
| `/gracias/` | `/en/thanks/` (noindex) |
| `/gracias-partner/` | `/en/thanks-partner/` (noindex) |

- Páginas reales exportadas, no traducción en el navegador. `<html lang>` correcto en cada idioma, canónica propia y `hreflang` recíproco (`es`, `en`, `x-default` → español), también en el sitemap. Título, descripción, JSON-LD, Open Graph e imagen social en su idioma (`public/astodev-social-en.png`).
- El blog sigue solo en español. En inglés no va en la navegación; en el pie, «Blog (in Spanish)». La página 404 es bilingüe.
- Los identificadores de las anclas son iguales en ambos idiomas.

**Botón.** En la cabecera, visible en escritorio y móvil sin abrir el menú: «ES / EN», con el idioma actual marcado. Son enlaces reales con `hreflang`, `lang` y nombre accesible completo («Ver en español», «View in English»). Lleva a la página equivalente y conserva ancla y parámetros. Desde el blog en español va a `/en/`. Sin banderas ni redirección automática por ubicación o navegador.

**Textos.** Traducción natural para un dueño de negocio, no literal. H1: «Put your business to work with software and AI.» Subtítulo: «We build chatbots, CRMs, ERPs and custom systems around the way you operate. Clear scope and price from day one.» Botones: «Get a free assessment», «See pricing». Oferta principal: «No customer slips away». Garantía: «If after 30 days the dashboard isn't logging every contact that comes in through the connected channels, we keep working at no cost until it does, or we refund you.» Rótulo de ejemplos: «Example with fictional data». Las interfaces de ejemplo también se traducen.

**Formularios.** Mismos `name` de formulario y de campos en ambos idiomas, para no romper Make ni Netlify. Se añade el campo oculto `idioma` (`es` o `en`) en los dos. Presupuesto en inglés: Under US$300, US$300 – US$900, US$900 – US$3,000, Over US$3,000, Not sure. Acción: `/en/thanks/` y `/en/thanks-partner/`. Mensajes prellenados de WhatsApp y correo en inglés. Calculadora de partners en USD: de 150 a 3.000, inicial 600; ejemplo 600 → 90.

**Código.** Un diccionario tipado por idioma: si falta un texto en inglés, falla TypeScript. Los componentes se comparten; nada de copiar páginas completas.

## Sitio

Rutas, todas con barra final: `/`, `/servicios/`, `/proyectos/`, `/precios/`, `/nosotros/`, `/partners/`, `/contacto/`, `/blog/`, `/blog/<slug>/` (los dos slugs actuales, incluido el que lleva «ó»), `/gracias/`, `/gracias-partner/`, `/404.html`, `/admin/`. Anclas que deben seguir vivas en servicios: `#web #software #automatizacion #ecommerce #integraciones #consultoria`; nuevas: `#ia #crm #erp`. En proyectos: `#driven #regenerate #wellview #energy #hotel`. En nosotros: `#daniel-burgoa`.

Navegación: Servicios, Proyectos, Precios, Nosotros, Blog. Botón: «Pedir diagnóstico». Partners y Contacto van en el pie.

### Inicio

1. **Portada.** H1: «Pon tu empresa a trabajar con software e IA.» Subtítulo: «Creamos chatbots, CRM, ERP y sistemas a la medida de tu operación. Con alcance y precio claros desde el principio.» Botones: «Pedir diagnóstico gratis» → `/contacto/`, «Ver precios» → `/precios/`. El símbolo ocupa la mitad derecha a gran tamaño, sangrando el borde: al cargar, los módulos forman los dos cuadrados y la intersección se abre como ventana con un panel pequeño en marcha (ver Movimiento). H1 visible desde el primer pintado.
2. **El sistema en marcha.** Escena fija durante el scroll en escritorio: un contacto recorre cinco estados y la interfaz cambia en cada uno: «Llega un contacto» → «La IA responde» → «Queda en tu CRM» → «Se agenda o se cotiza» → «Lo ves en tu panel». Rótulo permanente: «Ejemplo con datos ficticios». En móvil y sin movimiento: cinco pasos apilados, todos legibles.
3. **Soluciones.** Lista grande en filas, no tarjetas: nombre, una línea y precio desde; al pasar o enfocar, la fila se llena de morado. Agrupada en Inteligencia artificial, Sistemas de gestión, Web y automatización.
4. **Proyectos.** Los cinco proyectos reales con captura grande de su sitio público. Sin cifras.
5. **Oferta principal.** Bloque morado a todo el ancho con precio, contenido y garantía.
6. **Cómo trabajamos.** Diagnóstico (48 horas hábiles) → Propuesta por escrito → Construcción con avances → Puesta en marcha y soporte. Numerado porque es una secuencia real.
7. **Cierre.** «Cuéntanos qué te quita tiempo.» Botones a diagnóstico y WhatsApp.

Se eliminan de la versión anterior: los porcentajes ↓60 %, ↑35 % y ↓80 %, que no son resultados de clientes; la escalera de rangos de precios de Nosotros, que contradice los precios nuevos; «5+ años» repetido como cifra decorativa.

### Demás páginas

- **Servicios:** una sección por línea, con para quién es, qué incluye y precio. IA, CRM y ERP primero; cada una con un fragmento de interfaz de ejemplo propio y rotulado.
- **Precios:** oferta principal, tabla por grupo, mensuales, condiciones y preguntas frecuentes con `<details>`.
- **Proyectos:** textos actuales de reto y solución, enlaces actuales, capturas reales.
- **Nosotros, Partners, Blog, gracias:** conservar contenido y formulario actuales en el diseño nuevo. Partners: calculadora de 500.000 a 10.000.000, inicial 2.000.000, comisión 15 %; ejemplo de portada 2.000.000 → 300.000.
- **Contacto:** campos y nombres actuales. Necesidad: Chatbot o agente de IA, CRM, ERP, Software a medida, Automatización, Página web, Tienda online, Consultoría, Otro. Presupuesto: Menos de $1M, $1M – $3M, $3M – $10M, Más de $10M, No estoy seguro. Se acepta `?servicio=<id>` para preseleccionar.

### Formularios (requisito crítico)

El formulario de contacto publicado envía a un webhook de Make con `fetch`, y la CSP (`connect-src 'self'`) lo bloquea. La versión nueva debe:

1. Ser un `<form>` real en el HTML exportado, `method="POST"`, `data-netlify="true"`, `netlify-honeypot="bot-field"`, `form-name` oculto y `action="/gracias/"`. Funciona sin JavaScript.
2. Con JavaScript, enviar primero al webhook actual. Si la respuesta no es `ok` o falla la red, hacer el envío nativo a Netlify (`HTMLFormElement.prototype.submit.call(form)`). Nunca perder el mensaje ni mostrar solo un `alert`. Si el honeypot trae texto, no llamar al webhook.
3. Permitir `https://hook.us2.make.com` en `connect-src`.
4. `partners` mantiene su envío nativo a Netlify con `action="/gracias-partner/"`.

### Movimiento

Medido el 2026-12-22 en las seis referencias, más locomotive.ca y basement.studio (carga y scroll cuadro a cuadro, tiempos y curvas del código):

| Sitio | Qué hace que funcione | Qué tomamos | Qué evitamos |
| --- | --- | --- | --- |
| dejongm.com | Nada queda fijo en pantalla: el texto se enciende con el scroll y el proyecto activo destaca mientras los demás se apagan | Texto que se enciende; foco en el proyecto activo | **Sus dos barras cruzadas con degradado se parecen a nuestro símbolo: nada de degradados ni líneas de velocidad en los cuadrados** |
| miscstudio.nl | Partículas que forman un dibujo distinto en cada paso; borde pixelado entre secciones oscuras y claras | Un solo sistema gráfico que se transforma de paso en paso | Nube de puntos, carrusel 3D, precarga |
| wellspin.design | Alterna fondo oscuro y claro para marcar capítulos | Ritmo de fondos | 14 canvas y tramos vacíos al bajar rápido |
| meraia.it | Una pieza continua acompaña toda la página | Continuidad entre portada y siguiente escena | Contador de entrada, objeto que tapa texto |
| aaapulse.com | 151 KB de código y una sola curva en todo el sitio | Una curva única y poco peso | Muchos textos de 12 px |
| byintention.de | Sobriedad; nombre gigante en el pie | Cierre con el nombre gigante | Entradas que dejan secciones en blanco |

**Idea propia: los módulos.** El símbolo está hecho de módulos cuadrados. Datos sueltos se ordenan y forman el sistema. El mismo conjunto de módulos recorre la página:

1. **Carga (1,4 s, una vez).** Unos 600 módulos morados y verdes, dispersos en retícula, viajan a su sitio y forman los dos cuadrados. En la intersección se abre la ventana con el panel. El H1 ya está visible.
2. **Entrar al sistema (scroll, 100 % de altura).** La cámara se acerca a la intersección: los cuadrados crecen y salen por los bordes hasta que el visitante queda dentro. Enlaza sin corte con la escena siguiente.
3. **El sistema en marcha (escena fija, cinco pasos).** En cada paso los módulos se reordenan en una figura: globo de mensaje, destello, fichas de CRM, calendario, barras de panel. Junto a la figura cambia una interfaz HTML legible. Indicador de paso y salto por teclado.
4. **Soluciones.** El relleno morado de la fila entra por el lado por el que llega el cursor. Con teclado, desde la izquierda.
5. **Proyectos, sobre fondo niebla.** El borde entre tinta y niebla es una escalera de módulos que sube con el scroll. La captura del proyecto activo se ve plena y las demás se atenúan; los textos conservan siempre contraste AA.
6. **Oferta principal.** Un cuadrado morado se expande hasta ocupar todo el ancho.
7. **Pie.** «astodev» gigante, con los dos cuadrados cruzándose al llegar.
8. **Botones.** Los dos cuadraditos del icono se juntan al pasar o enfocar.

**Reglas técnicas**

- Una curva para todo: `cubic-bezier(0.16, 1, 0.3, 1)` (`CustomEase`); en animación ligada al scroll, `none`. Interacción 180–300 ms, entradas 700–900 ms, escalonado 0,04–0,08 s.
- Módulos en **un solo** `<canvas>` 2D, sin WebGL ni librería 3D. Densidad de píxeles máxima 2; 600 módulos en escritorio, 260 en móvil. Se dibuja solo si algo cambia y se detiene fuera de pantalla o con la pestaña oculta.
- El canvas es decorativo (`aria-hidden`). Debajo hay un SVG del símbolo en el HTML, que es lo que se ve sin JavaScript, con movimiento reducido o si el canvas falla.
- `lenis` solo con puntero fino, pantalla ≥ 900 px y sin movimiento reducido; se carga después de la página y se conecta a ScrollTrigger. En móvil, scroll nativo. Los enlaces a anclas y el teclado siguen funcionando.
- Todo dentro de `gsap.matchMedia()`. El contenido es visible sin JavaScript: el estado oculto lo pone GSAP, nunca el CSS. Los disparadores visibles al cargar usan `clamp()`.
- Móvil: sin escenas fijas. Los cinco pasos se apilan, cada uno con su figura.
- Bajar rápido nunca muestra una sección en blanco: las entradas parten de un estado legible (desplazamiento o recorte parcial, no opacidad 0 en bloques completos).
- Solo `transform`, `opacity` y `clip-path`.

### Calidad

Lighthouse ≥ 95 en las cuatro categorías en móvil; contraste AA; foco visible en neón sobre oscuro y en tinta sobre morado o neón; objetivos táctiles de 44 px; sin desplazamiento horizontal a 360 px; JavaScript de la primera carga de inicio ≤ 230 KB comprimidos.

## Plan de construcción

Ejecutan subagentes Sonnet en esfuerzo medio (regla del repositorio). Sin commits hasta que el propietario lo pida.

### Tarea 1: paquete de marca

**Archivos:** `public/astodev-logo.svg`, `public/favicon.svg`, `public/astodev-social.{svg,png}`, `astodev - info/logos/*`, `astodev - info/guia-de-marca-astodev.{html,pdf}`, `astodev - info/ASTODEV_CONTEXT.md` (solo lo visual).

- [ ] Regenerar las 12 piezas de `logos/` con los mismos usos y dimensiones, en los colores y tipografías nuevos, con el texto convertido a trazos en los SVG. Renombrar `fondo-grafito` → `fondo-tinta` y `marfil` → `niebla`.
- [ ] Guía: idea, símbolo y construcción, área segura y mínimos, versiones, usos incorrectos, color con contrastes, tipografía, movimiento, voz, aplicaciones. PDF exportado desde el mismo HTML.
- [ ] Comprobar dimensiones de cada PNG y revisar cada pieza a la vista.

### Tarea 2: sitio

**Archivos:** `src/app/**`, `src/components/**`, `src/content/{offers,projects,site}.ts`, `src/content/blog/*` (sin tocar), `src/lib/blog.ts`, `scripts/check-site.mjs`, `next.config.ts`, `tsconfig.json`, `package.json`, `package-lock.json`, `netlify.toml`, `.lighthouserc.cjs`, `.gitignore`, `.claude/launch.json`, `public/img/projects/*`, `public/sitemap.xml` y `robots.txt` (pasan a `src/app/sitemap.ts` y `robots.ts`), `README.md`, `AGENTS.md`, `PRODUCT.md`. Se eliminan los `.astro`, `astro.config.mjs`, `src/content.config.ts` y las fuentes viejas.

**Interfaces:**

```ts
type OfferGroup = 'ia' | 'gestion' | 'web';
interface Offer { id: string; name: string; group: OfferGroup; price: number; priceNote?: string; summary: string; includes: string[]; anchor: string; }
export const offers: Offer[]; export const mainOffer: Offer & { guarantee: string };
export const monthly: { id: 'care' | 'growth'; name: string; price: number; summary: string }[];
export const pricingTerms: string;
export function formatCOP(value: number): string; // 1150000 → "$1.150.000"
```

- [ ] Escribir primero `scripts/check-site.mjs` (`npm run check`), que falla si en `out/`: falta una ruta o ancla de este documento; un enlace interno no existe; `contacto` o `partners` no cumplen el marcado de formularios; aparece `60%`, `35%` u `80%` como resultado, o un precio que no salga de `offers.ts`; falta `<title>`, descripción, canónica o un único `<h1>`; `netlify.toml` no permite Make en `connect-src` o no publica `out`.
- [ ] Ejecutarlo y ver que falla. Construir hasta que `npm run build && npm run check` pase.
- [ ] `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`; `publish = "out"`. Conservar cabeceras, redirección y `/admin/`. Node 22 en `netlify.toml`, como en CI y AGENTS.md.
- [ ] JSON-LD, Open Graph, `noindex` de las páginas de gracias y saneado del markdown del blog, iguales que hoy.

### Qué revisar con más cuidado

1. Make caído o bloqueado: el mensaje llega por Netlify.
2. Artículo con «ó» en la URL: abre directo y desde el listado.
3. JavaScript desactivado o movimiento reducido: todo el contenido se lee.
4. Cambio de ancho con la escena fija activa: no queda espacio vacío ni contenido oculto.
5. `/precios/#...` y `/servicios/#...` desde otra página: aterrizan bien bajo la cabecera fija.
