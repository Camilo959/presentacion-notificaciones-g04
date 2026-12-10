// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Sitio 100 % estático: Vercel lo sirve sin adaptador.
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  redirects: {
    '/': '/1',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
