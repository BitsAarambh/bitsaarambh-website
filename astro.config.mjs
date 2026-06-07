// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

import { SITE } from './src/consts';

// Keystatic (the local content editor at /keystatic) only loads during
// `astro dev`. Production builds stay pure-static for Cloudflare Pages —
// no server adapter, no extra client JS on the public site.
const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  output: 'static',
  integrations: [
    mdx(),
    sitemap(),
    ...(isDev ? [react(), keystatic()] : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
