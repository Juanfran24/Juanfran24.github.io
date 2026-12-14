import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://juanfran24.github.io',
  base: '/',
  output: 'static',
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
