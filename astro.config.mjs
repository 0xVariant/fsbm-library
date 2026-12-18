import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL || 'https://fsbmc.vercel.app',
  base: '/',
  build: { assets: '_assets' },
});
