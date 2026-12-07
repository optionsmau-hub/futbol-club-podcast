# Futbol Club Podcast

Landing page del podcast "Futbol Club Podcast" (React + Vite + Tailwind). Página de una sola pantalla con hero, sección "Sobre el show", links a redes sociales y contacto por mail — sin backend.

## Correr localmente

```bash
npm install
npm run dev
```

Abrí la URL que imprime Vite (típicamente `http://localhost:5173`).

## Contenido pendiente de completar

- **Foto del host** (`src/components/About.jsx`): Daniel Rengel ya tiene nombre y bio reales; falta una foto para reemplazar el avatar con su inicial.
- **Plataformas de audio** (`src/components/Socials.jsx`): todavía no hay links a Spotify/Apple Podcasts porque el show no está publicado ahí. Agregarlos apenas estén disponibles.
- Email de contacto, y links a Instagram, X, Facebook, YouTube y Twitch, ya son los reales.

## Desplegar en Netlify

1. Subí este repo a GitHub (o conectá la carpeta directamente con `netlify deploy`).
2. En Netlify: **Add new site > Import an existing project**, elegí el repo.
3. Build command: `npm run build` — Publish directory: `dist` (ya están en `netlify.toml`, Netlify los detecta solo).
4. Deploy.

## Automatización de datos deportivos

- **Partidos** (`src/components/Matches.jsx` + `netlify/functions/fixtures.js`): resultados, próximos partidos y tabla de posiciones vía [API-Football](https://www.api-football.com/) (plan free, 100 req/día). Requiere la variable de entorno `API_FOOTBALL_KEY` en Netlify. El `league` que llega por query string se valida contra el allowlist de `src/data/leagues.js` — nunca se reenvía como texto libre a la API externa.
- **Noticias** (`src/components/News.jsx` + `netlify/functions/news.js`): titulares de BBC/ESPN/Marca vía RSS, clasificados en "fichajes" o "general" por palabras clave. No necesita API key.
- Ambas respuestas se cachean 10 minutos en `localStorage` del lado del cliente (`src/hooks/useCachedFetch.js`) para no gastar la cuota gratuita de la API en cada visita.

## Estándar de seguridad (reusable en otros sitios del mismo stack)

Este proyecto es la base para futuras páginas con React + Vite + Tailwind + Netlify. Lo que vale la pena copiar tal cual:

- **Headers de seguridad** (`netlify.toml`, bloque `[[headers]]`): CSP (con `object-src 'none'` y `upgrade-insecure-requests`), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy` y HSTS (con `preload`) aplicados a todas las rutas. Al copiarlo a otro proyecto, ajustar `connect-src`/`img-src`/`style-src` según qué dominios externos use ese sitio puntual (APIs, fuentes, imágenes).
- **Banner de cookies** (`src/components/CookieBanner.jsx` + `src/lib/cookieConsent.js`): guarda la elección del visitante en `localStorage`. Hoy el sitio no usa cookies de tracking, pero cuando se sume Google Analytics (u otra herramienta), hay que envolver la carga de ese script con `hasAnalyticsConsent()` de `src/lib/cookieConsent.js` para que solo se cargue si el visitante aceptó.
- **Funciones serverless como proxy**: ninguna API key externa (como `API_FOOTBALL_KEY`) se expone al navegador — siempre se llama desde una Netlify Function, y cualquier parámetro que venga del cliente (como `league`) se valida contra un allowlist antes de reenviarlo a la API externa.
- **`public/robots.txt`**: bloquea el crawling de `/.netlify/functions/*` para que bots de buscadores no gasten la cuota diaria de las APIs externas.
- **`public/.well-known/security.txt`** (RFC 9116): contacto para que un investigador de seguridad reporte una vulnerabilidad de forma responsable, en vez de publicarla.
