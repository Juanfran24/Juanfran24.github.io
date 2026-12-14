# Portafolio de Juan Esteban Franco

## Objetivo

Facilitar la búsqueda de empleo remoto en desarrollo móvil y front-end. En la primera pantalla deben quedar claros el perfil, la experiencia en banca móvil y las vías de contacto. La referencia aprobada es la maqueta local `sky-blue.html`.

## Decisiones

- Página única en inglés. Cada tarjeta muestra de entrada qué problema resuelve el proyecto, la solución, una decisión técnica, el stack y el estado. Sin páginas intermedias, modales ni desplegables para leer el detalle. Demo y código enlazan directamente a sus destinos cuando estén disponibles. Las anclas `/#easy-expenses` y `/#nuestro-partido` permiten compartir cada tarjeta. Añadir un Markdown incorpora otro proyecto a la portada.
- Astro SSG, TypeScript estricto, Tailwind 4 con tokens, fuentes locales y CSS para interacciones. Sin hidratación ni dependencia de JS para navegar. Generar únicamente `dist/` para producción.
- Fondo `#0A0A0C`, tarjetas `#18181D`, acento `#80CAFF`, hover `#ADDFFF`. Space Grotesk, Inter y JetBrains Mono. Retrato `foto-pro.png` a color, fondo de estudio, marco azul noche y luz suave. En móvil, una columna con el texto primero.
- Navegación sticky, presentación, proyectos, trayectoria, herramientas y trabajo con agentes, formación desplegable y contacto. Enlaces a LinkedIn, GitHub, correo y descarga de `Profile-linkedin.pdf`. Los 300.000 usuarios activos corresponden a Blu Personas, no a los proyectos personales. Usar el PDF actualizado como fuente de trayectoria y certificaciones.
- Easy Expenses: finanzas personales, React Native, Expo y Firebase; v2 en validación. Nuestro Partido: convocatoria semanal, minutos y cobros, Next.js y Supabase; desplegado. Usar ilustraciones rotuladas mientras falten capturas finales. Mostrar demos y repositorios solo con URL pública confirmada.
- Excluir proyectos académicos anteriores, CV antiguos, prototipos y datos locales del sitio generado. No trasladar automáticamente scripts de terceros del sitio descartado.
- GitHub Pages en `https://juanfran24.github.io/`, publicación automática al hacer push a `main`. El repositorio usa `master`; la transición de rama y activación de Pages son pasos operativos separados. No publicar durante la implementación.
