# U2 Buenos Aires 2027 — Cinematic scroll landing

Landing page estática y responsive. El scroll vertical controla el tiempo del video original: apertura de nubes, descenso hacia Buenos Aires, fuegos artificiales y caída de los tickets.

## Publicación

El sitio está preparado para GitHub Pages mediante GitHub Actions. En el repositorio, entrá a **Settings → Pages** y seleccioná **GitHub Actions** como Build and deployment source.

## Recurso de video pendiente

Por el momento están cargados el código y la configuración de despliegue. Para que la experiencia cinematográfica funcione completa, falta subir el archivo original:
- Ruta requerida: `assets/u2-surprise.mp4`
- Video: 10 segundos, 1280×720.

También se espera `assets/poster.jpg` como imagen de portada. Sin el MP4, el scroll no puede controlar la secuencia de video.

## Ejecutar localmente

```bash
python3 -m http.server 8000
```

Abrir http://localhost:8000. No abrir `index.html` directamente como `file://`.
