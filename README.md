# U2 · Una sorpresa — cinematic scroll experience

Micrositio estático responsive para una sorpresa privada. El scroll controla el tiempo de una secuencia de video de 10 segundos (H.264, 1280×720, 24fps); al terminar, la página revela los datos del evento en HTML accesible.

## Estructura

```text
public/
  index.html
  favicon.svg
  css/styles.css
  js/main.js
  assets/
    poster.jpg
    u2-surprise.mp4
    ticket-reference.png
.agents/skills/
  ux-ui-quality/SKILL.md
  scroll-experience/SKILL.md
  vercel-static-deploy/SKILL.md
AGENTS.md
vercel.json
package.json
scripts/check-site.mjs
docs/QA.md
```

## Desarrollo y validación

No hay framework ni dependencias de terceros. Para servir localmente:

```bash
python3 -m http.server 8000 --directory public
```

Antes de publicar:

```bash
npm run check
```

## Deploy automático en Vercel

Con el repositorio conectado a Vercel, cada push a `main` genera un deploy de producción y los pull requests generan previews. Configuración del proyecto:

- Framework Preset: **Other**.
- Root Directory: `.`.
- Build Command: `npm run check`.
- Output Directory: `public`.
- Install Command: vacío.

Vercel es el único proveedor de deploy. GitHub aloja el código y las fuentes. No se usa GitHub Pages.

## Recursos multimedia

Los tres recursos originales están incluidos en `public/assets/`. El video es la composición única sincronizada con scroll; no se separó artificialmente en capas porque eso alteraría la continuidad de iluminación y perspectiva.

## Criterio de calidad

Consultar `AGENTS.md`, los playbooks de `.agents/skills/` y `docs/QA.md` antes de modificar o publicar. No declarar el deploy terminado hasta comprobar el sitio publicado y las respuestas HTTP de los recursos multimedia.
