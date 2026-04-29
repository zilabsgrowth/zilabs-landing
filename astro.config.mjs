import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zilabsgrowth.github.io',
  base: '/nama-repo',
  vite: {
    plugins: [tailwindcss()],
  },
});
