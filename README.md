# Juan Esteban Franco · Portfolio

Portafolio de una página en Astro y Tailwind CSS. El perfil, la experiencia y el detalle de cada proyecto se sirven como HTML estático.

## Desarrollo local

Usa Node.js 22.24.0 (ver `.node-version`) y npm:

```sh
npm ci
npm run dev
```

Para verificar el resultado de producción:

```sh
npm run check
npm run build
npm test
npm run preview
```

## Actualizar contenido

- Perfil, experiencia y formación: `src/data/profile.ts`.
- CV descargable: `public/cv/Juan_Esteban_Franco_Frontend_Engineer.pdf`.
- Proyectos: crea un Markdown de nombre corto con guiones en `src/content/projects/`. Copia el encabezado de un proyecto existente y ajusta el título, resumen, categoría, estado, orden y stack. Si incluyes una imagen de `src/assets/`, añade también su texto alternativo.
- La ficha con menor `order` se destaca automáticamente. El cuerpo del Markdown aparece directamente en la tarjeta. Resume el problema, la contribución y una decisión técnica verificable. Añade `demo`, `repository` o `release` solo si tienes un enlace público. Usa `releaseLabel` para identificar la descarga. Si no hay una captura real, omite `image` e `imageAlt`.
- Para mostrar un vídeo, guarda el MP4 en `public/videos/` y añade `video: /videos/nombre.mp4`. `image` pasa a ser su portada. El vídeo se descarga solo al reproducirlo.
- El nombre del archivo determina el ancla. Por ejemplo, `platario.md` se comparte como `/#platario`. Evita los nombres de secciones reservados, como `projects` y `experience`.

## Hosting

El sitio se publica en **GitHub Pages** en `https://juanfran24.github.io/`. Como es un sitio personal, `base` es `/`. Cada push a `main` ejecuta el chequeo, compila, ejecuta las pruebas y publica `dist/` mediante `.github/workflows/deploy.yml`. Puedes seguir el despliegue en la pestaña **Actions** del repositorio.

| Plataforma | Configuración | Cuándo elegirla |
| --- | --- | --- |
| GitHub Pages | Workflow incluido; rama `main`; artefacto `dist/` | Conservar el dominio y evitar otra integración. |
| Cloudflare Pages | Preset Astro; Node 22.24.0; comando `npm run build`; salida `dist` | Previews por PR y mayor control de headers y caché en CDN. |
| Vercel | Preset Astro; Node 22.x actualizado (mínimo 22.23.4); comando `npm run build`; salida `dist` | Previews por PR y una configuración rápida desde GitHub. |

En Cloudflare Pages y Vercel, configura `main` como rama de producción y actualiza `site` en `astro.config.mjs` y la URL del sitemap en `public/robots.txt` si cambia el dominio. No hace falta un adaptador SSR. La velocidad de build dependerá de la región, la caché y el procesamiento de imágenes.
