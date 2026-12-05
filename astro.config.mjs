// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const owner = process.env.GITHUB_REPOSITORY?.split('/')[0];
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserSite = owner && repo === `${owner}.github.io`;
const base = process.env.BASE_PATH ?? (repo && !isUserSite ? `/${repo}` : '/');
const site =
  process.env.SITE_URL ??
  (owner ? `https://${owner}.github.io` : 'https://shubhamsk1999.github.io');

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
