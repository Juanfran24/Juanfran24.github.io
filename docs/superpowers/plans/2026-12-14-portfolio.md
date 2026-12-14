# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir el prototipo azul aprobado en un portafolio estático para candidaturas remotas.

**Architecture:** Astro genera una única página con una tarjeta visible por entrada Markdown. Los componentes consumen datos tipados y recursos locales optimizados en compilación.

**Tech Stack:** Astro, TypeScript estricto, Tailwind CSS 4, npm, GitHub Actions.

**Spec:** [Diseño aprobado](../specs/2026-12-14-portfolio-design.md)

## Global Constraints

Inglés, mobile-first, navegación sin JS, fondo `#0A0A0C`, tarjetas `#18181D`, acento `#80CAFF`, hover `#ADDFFF`. Publicar solo `dist/` en la raíz del dominio. No cambiar el remoto ni publicar durante el desarrollo.

## Review Focus

1. Pantalla de 320 px: navegación y botones accesibles sin desplazamiento horizontal.
2. Teclado y movimiento reducido: foco visible y anclas fuera del encabezado.
3. PDF equivocado: servir únicamente el perfil de LinkedIn actualizado.
4. Proyecto sin demo: omitir el enlace y mantener el detalle visible.
5. Enlace compartido: al recargar, el ancla debe mostrar la tarjeta sin que la tape la navegación.

### 1. Portada y sistema visual

**Archivos:** `package.json`, `package-lock.json`, `.gitignore`, `astro.config.mjs`, `tsconfig.json`, `src/{layouts/Base.astro,pages/index.astro,styles/global.css,data/profile.ts,assets/foto-pro.png}`, `src/components/{Navbar,Hero,Experience,Toolkit,Footer}.astro`, `public/cv/Profile-linkedin.pdf`.

**Interfaz:** `profile.ts` exporta `profile`, `experience` y `education`; `Base.astro` recibe `{ title: string; description: string }` y un slot.

- [ ] Establecer la línea base: `npm run build` debe fallar inicialmente por falta de `package.json`.
- [ ] Instalar Astro, `@tailwindcss/vite`, fuentes locales y `@astrojs/check`; configurar `output: 'static'`, `site: 'https://juanfran24.github.io'` y `base: '/'`. Ignorar dependencias, build, `.astro/` y `.superpowers/`.
- [ ] Construir la portada según el diseño con `<Image>`, enlaces nativos, metadatos y datos del PDF. Retirar el sitio anterior una vez verificado el reemplazo.
- [ ] Ejecutar `npm run check` y `npm run build`: cero errores. Comparar el hash del único PDF de `dist/` con el adjunto.
- [ ] En Chromium a 320, 390 y 1440 px verificar `scrollWidth <= clientWidth`, tabulación, foco, anclas y `prefers-reduced-motion: reduce`.
- [ ] Revisar el diff para el commit `feat: build static portfolio homepage`.

### 2. Proyectos publicables

**Archivos:** `src/content.config.ts`, `src/content/projects/{easy-expenses,nuestro-partido}.md`, `src/components/ProjectCard.astro`, `src/pages/index.astro`, `tests/site.test.mjs`.

**Interfaz:** `ProjectCard` recibe `project: CollectionEntry<'projects'>`; cada ficha define `title`, `summary`, `status`, `stack: string[]`, `order: number`, `image?`, `demo?` y `repository?`. El nombre de archivo determina el slug.

- [ ] Escribir pruebas con `node:test` sobre `dist/index.html`: para cada slug `assert.equal(home.split('id="' + slug + '"').length, 2)`; verificar `assert.doesNotMatch(home, /href="(?:\/projects\/|undefined"|null"|")/)`.
- [ ] Ejecutar `node --test tests/site.test.mjs`: debe fallar antes de incorporar las tarjetas.
- [ ] Validar entradas con el esquema de Astro, ordenar por `order` y renderizar el cuerpo Markdown en `<article id={project.id}>`. Incorporar vistas ilustrativas y soporte para capturas optimizadas.
- [ ] Resumir problema, solución y decisión técnica en frases breves visibles junto al stack y estado. Mostrar solo enlaces directos confirmados a demo y código.
- [ ] Compilar y repetir las pruebas. Con `npm run preview`, recargar `/#easy-expenses` y `/#nuestro-partido` en móvil y escritorio. Verificar que se lee el detalle sin interacción, que el encabezado no lo tapa y que cada enlace externo lleva al destino en un clic.
- [ ] Revisar el diff para el commit `feat: show project details inline`.

### 3. Entrega estática

**Archivos:** `.github/workflows/deploy.yml`, `README.md`, `package.json`.

**Interfaz:** el workflow consume `npm ci`, `npm run check`, `npm run build` y `npm test`; el artefacto es `dist/`.

- [ ] Comprobar que falta el workflow con `Test-Path .github/workflows/deploy.yml` → `False`.
- [ ] Crear flujo en push a `main` con permisos de lectura, Pages e identidad OIDC, concurrencia, verificación previa y despliegue oficial de Pages.
- [ ] Documentar ejecución local, alta de proyectos, transición de `master` a `main`, activación de Pages y alternativas Cloudflare Pages/Vercel.
- [ ] Reproducir los cuatro comandos del flujo en local. Verificar que el artefacto excluye `.superpowers`, `Curriculum.pdf` y `Profile.pdf`. Registrar qué verificaciones requieren el despliegue real.
- [ ] Revisar `git diff --check` y el alcance del commit `ci: configure GitHub Pages deployment`.

## Resultado de la implementación

- Portada, tarjetas Markdown y flujo de Pages implementados en `feat/astro-portfolio`. Las URLs públicas verificadas se muestran directamente; Easy Expenses enlaza al release v1 y conserva el estado de v2 en validación. Las vistas previas son ilustraciones identificadas como tales.
- Se usa Astro 7 y Node 22.24.0: Astro 6 salía en la auditoría con avisos críticos y altos. La auditoría de Astro 7 deja avisos moderados en la cadena de optimización de SVG; el build solo procesa imágenes versionadas y el sitio desplegado no ejecuta ese optimizador.
- Verificación local: una página estática, sin JavaScript ejecutable; tres pruebas; el hash del CV coincide con el adjunto. En Chromium se revisaron 320, 390 y 1440 px, teclado, foco, movimiento reducido, recursos y recarga por ancla. Se verificó además que una ficha temporal sin imagen se compila y se muestra.
- La revisión independiente detectó la obligatoriedad de las imágenes, IDs reservados, semántica de listas y una etiqueta de release fija. Se hicieron opcionales las imágenes, se validaron colisiones y se corrigieron las etiquetas y listas.
- Pendientes de verificación: handset real, métricas de Lighthouse y ejecución de Pages una vez que el remoto use `main`. Los comandos de despliegue se probaron localmente; el workflow no se ejecutó en GitHub.
