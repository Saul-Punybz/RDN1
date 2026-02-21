# Reciclaje del Norte - Astro Redesign

Astro website prepared for deployment on Netlify or Vercel.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview
```

## Routes

Spanish:
- `/`
- `/servicios`
- `/impacto`
- `/empleos`
- `/blog`
- `/contacto`

English:
- `/en`
- `/en/services`
- `/en/impact`
- `/en/jobs`
- `/en/blog`
- `/en/contact`

## Deploy to Netlify

Use:
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `20`

`netlify.toml` is included.

## Deploy to Vercel

Use:
- Framework preset: `Astro`
- Build command: `npm run build`
- Output directory: `dist`

`vercel.json` is included.

## Notes

- Contact forms include `data-netlify="true"` and are ready for Netlify Forms.
- For Vercel form processing, connect an API endpoint or third-party form backend.
