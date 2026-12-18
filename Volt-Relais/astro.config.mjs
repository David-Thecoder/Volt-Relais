import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Netlify provides URL during production builds. Other hosts can set PUBLIC_SITE_URL.
const site = process.env.PUBLIC_SITE_URL || process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4321');

export default defineConfig({
  site,
  integrations: [vue(), react()],
  vite: { plugins: [tailwindcss()] },
});
