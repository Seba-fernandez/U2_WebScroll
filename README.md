# U2 Buenos Aires 2027 — Cinematic scroll experience

Landing page estática responsive. El scroll controla el tiempo del video original de 10 segundos (1280×720, 24 fps): apertura de nubes, descenso hacia Buenos Aires, fuegos artificiales y aparición de los tickets.

## Técnica visual

Para conservar el aspecto exacto de la secuencia, el proyecto utiliza el video original como una única composición sincronizada con el scroll. Separar el cielo, las nubes, el estadio y los fuegos artificiales en PNG independientes generaría diferencias de iluminación, bordes y parallax artificial. La reproducción por tiempo del video conserva la continuidad visual y permite que el navegador decodifique H.264 por hardware cuando está disponible.

El script limita los cambios de tiempo a 24 actualizaciones por segundo y agrupa los eventos de scroll con requestAnimationFrame. El texto final permanece en HTML real y accesible.

## Recursos requeridos

- `assets/u2-surprise.mp4` — video original.
- `assets/poster.jpg` — portada y fondo de carga.
- `assets/ticket-reference.png` — referencia de arte.

## Ejecutar localmente

```bash
python3 -m http.server 8000
```

Abrir http://localhost:8000. No abrir el archivo directamente con `file://`.

## Deploy con Vercel

El proyecto es estático y no requiere build ni dependencias. En Vercel, importar este repositorio y configurar:

- Framework Preset: **Other**.
- Build Command: dejar vacío.
- Output Directory: `.` (raíz del repositorio).
- Install Command: dejar vacío.

Asegurarse de que los recursos estén versionados en `assets/`: `u2-surprise.mp4`, `poster.jpg` y `ticket-reference.png`. Sin el video y el póster la experiencia principal no funciona correctamente.
