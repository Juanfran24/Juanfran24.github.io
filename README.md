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
- CV descargable: `public/cv/Profile-linkedin.pdf`.
- Proyectos: crea un Markdown de nombre corto con guiones en `src/content/projects/`. Copia el encabezado de un proyecto existente y ajusta el título, resumen, categoría, estado, orden y stack. Si incluyes una imagen de `src/assets/`, añade también su texto alternativo.
- El cuerpo del Markdown aparece directamente en la tarjeta. Resume el problema, el resultado y una decisión técnica. Añade `demo`, `repository` o `release` solo si tienes un enlace público. Usa `illustration: true` si la imagen es ilustrativa.
- El nombre del archivo determina el ancla. Por ejemplo, `easy-expenses.md` se comparte como `/#easy-expenses`. Evita los nombres de secciones reservados, como `projects` y `experience`.

## Hosting

**GitHub Pages** es la opción inicial para conservar `https://juanfran24.github.io/`. El repositorio corresponde a un sitio personal, por lo que `base` es `/`. Cuando vayas a publicar, acuerda la transición de la rama predeterminada `master` a `main` y selecciona **Settings → Pages → Source → GitHub Actions**. Cada push a `main` ejecuta el chequeo, compila, ejecuta las pruebas y publica `dist/` mediante `.github/workflows/deploy.yml`.

| Plataforma | Configuración | Cuándo elegirla |
| --- | --- | --- |
| GitHub Pages | Workflow incluido; rama `main`; artefacto `dist/` | Conservar el dominio y evitar otra integración. |
| Cloudflare Pages | Preset Astro; Node 22.24.0; comando `npm run build`; salida `dist` | Previews por PR y mayor control de headers y caché en CDN. |
| Vercel | Preset Astro; Node 22.x actualizado (mínimo 22.23.4); comando `npm run build`; salida `dist` | Previews por PR y una configuración rápida desde GitHub. |

En Cloudflare Pages y Vercel, configura `main` como rama de producción y actualiza `site` en `astro.config.mjs` y la URL del sitemap en `public/robots.txt` si cambia el dominio. No hace falta un adaptador SSR. La velocidad de build dependerá de la región, la caché y el procesamiento de imágenes.
