# Astodev — sitio web

Sitio en español e inglés construido con [Next.js](https://nextjs.org) (App Router, exportación estática) y TypeScript, desplegado en Netlify.

## Estructura

```
src/
  app/
    (es)/                  Rutas en español y blog, con su layout raíz (lang="es-CO")
    (en)/en/               Rutas en inglés, con su layout raíz (lang="en")
    global-not-found.tsx   404 bilingüe
    globals.css            Tokens y estilos compartidos
  components/
    screens/               Una pantalla por página, compartida por los dos idiomas
    home/                  Escenas y movimiento de la portada
  content/                 Precios (offers.ts), proyectos, partners y blog
  i18n/                    Rutas por idioma y diccionarios tipados (es.ts, en.ts)
```

| Español | Inglés |
| --- | --- |
| `/` | `/en/` |
| `/servicios/` | `/en/services/` |
| `/proyectos/` | `/en/work/` |
| `/precios/` | `/en/pricing/` |
| `/nosotros/` | `/en/about/` |
| `/partners/` | `/en/partners/` |
| `/contacto/` | `/en/contact/` |
| `/gracias/` | `/en/thanks/` |
| `/gracias-partner/` | `/en/thanks-partner/` |
| `/blog/` | (solo español) |

## Desarrollo

Node.js 22.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera out/
npm run check      # revisa out/: rutas, anclas, enlaces, idiomas, precios y formularios
npm run preview    # sirve out/ en http://localhost:4321
```

## Textos y precios

- Los textos están en `src/i18n/es.ts` y `src/i18n/en.ts`. Si falta uno en un idioma, falla la compilación.
- Los precios solo se escriben en `src/content/offers.ts`: `price` en pesos colombianos y `usd` en dólares enteros, fijados a mano. No hay conversión automática.

## Formularios

Contacto y partners usan Netlify Forms, con honeypot (`bot-field`) y un campo oculto `idioma`. Funcionan sin JavaScript. Con JavaScript, el de contacto se envía primero a un webhook de Make y, si falla o tarda más de 6 segundos, cae al envío nativo de Netlify. La entrega solo se puede comprobar en un despliegue.

Las notificaciones por correo se configuran en Netlify, en *Forms → Form notifications*.

## Calidad de los pull requests

El workflow `.github/workflows/lighthouse.yml` compila el sitio y audita `/` y `/en/` en móvil y escritorio, tres veces cada una. La mediana de Performance, Accessibility, Best Practices y SEO debe ser de al menos 95. Para exigirlo antes del merge, marca como obligatorios los checks `Lighthouse (mobile)` y `Lighthouse (desktop)` en las reglas de la rama.

```bash
npm run build
npm run lighthouse
npm run lighthouse -- --collect.settings.preset=desktop
```

## Netlify

`netlify.toml` define el comando (`npm run build`), la carpeta publicada (`out`), las cabeceras y la CSP.

## Contacto en el sitio

Correo y mensajes predeterminados en `src/config/contact.ts`; WhatsApp y redes en `src/content/site.ts`.
