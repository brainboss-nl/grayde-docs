import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

const site = 'https://docs.grayde.net';

export default defineConfig({
  site,
  integrations: [
    starlight({
      title: 'Grayde docs',
      description: 'Documentation for Grayde for Jira.',
      logo: {
        light: './src/assets/grayde-logo-color.svg',
        dark: './src/assets/grayde-logo-reversed.svg',
        alt: 'Grayde',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${site}/apple-touch-icon.png` } },
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}/og.png` } },
      ],
      customCss: [
        '@fontsource/poppins/latin-400.css',
        '@fontsource/poppins/latin-500.css',
        '@fontsource/poppins/latin-600.css',
        './src/styles/grayde.css',
      ],
      // Relative links keep working on both docs.grayde.net and the github.io address.
      plugins: [starlightLinksValidator({ errorOnRelativeLinks: false })],
      sidebar: [
        { label: 'Getting started', slug: 'getting-started' },
        {
          label: 'Using Grayde',
          items: [
            { slug: 'quality-standards' },
            { slug: 'grayde-score' },
            { slug: 'statistics' },
            { slug: 'search-with-jql' },
          ],
        },
        {
          label: 'Reference',
          items: [{ slug: 'data-and-permissions' }, { slug: 'support' }],
        },
      ],
    }),
  ],
});
