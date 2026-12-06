# Futbol Club Podcast

Landing page del podcast "Futbol Club Podcast" (React + Vite + Tailwind). Página de una sola pantalla con hero, sección "Sobre el show", links a redes sociales y contacto por mail — sin backend.

## Correr localmente

```bash
npm install
npm run dev
```

Abrí la URL que imprime Vite (típicamente `http://localhost:5173`).

## Contenido pendiente de completar

- **Hosts** (`src/components/About.jsx`): nombres, roles y bios son placeholder — reemplazar con los datos reales.
- **Email de contacto** (`src/components/Contact.jsx`): usa `hola@futbolclubpodcast.com` como placeholder — cambiar por el email real.
- **Plataformas de audio** (`src/components/Socials.jsx`): todavía no hay links a Spotify/YouTube/Apple Podcasts porque el show no está publicado en ninguna. Agregarlos ahí apenas estén disponibles.
- Los links a redes sociales (Instagram, X, Facebook, YouTube) ya apuntan a los handles reales del logo.

## Desplegar en Netlify

1. Subí este repo a GitHub (o conectá la carpeta directamente con `netlify deploy`).
2. En Netlify: **Add new site > Import an existing project**, elegí el repo.
3. Build command: `npm run build` — Publish directory: `dist` (ya están en `netlify.toml`, Netlify los detecta solo).
4. Deploy.
