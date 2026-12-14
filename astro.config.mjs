// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

// Docs live under /docs on the main site. Every page sits in
// src/content/docs/docs/, so its URL starts with /docs/.
export default defineConfig({
  site: 'https://tessaly.dev',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Tessaly',
      description: 'Run many coding agents in parallel, on your own machine.',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        alt: 'Tessaly',
      },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: 'any' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
      ],
      customCss: ['./src/styles/theme.css'],
      components: {
        // Adds the "Available since" note from a page's `since` field.
        PageTitle: './src/components/PageTitle.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/tessaly-dev/tessaly' },
      ],
      editLink: {
        baseUrl: 'https://github.com/tessaly-dev/tessaly.dev/edit/main/',
      },
      plugins: [starlightLinksValidator()],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Introduction', slug: 'docs' },
            'docs/install',
            'docs/sign-in',
          ],
        },
        {
          label: 'Use Tessaly',
          items: [
            'docs/repositories',
            'docs/agents',
            'docs/chat',
            'docs/permissions',
            'docs/workspaces',
            'docs/scripts',
            'docs/issues',
            'docs/prompt-links',
            'docs/home-and-board',
            'docs/navigation',
            'docs/pull-requests',
            'docs/activity',
            'docs/checkpoints',
            'docs/tool-calls',
            'docs/cost',
            'docs/notifications',
            'docs/updates',
          ],
        },
        {
          label: 'Run it your way',
          items: [
            {
              label: 'Remote access',
              items: [
                'docs/remote-access',
                'docs/remote-access/ssh-tunnel',
                'docs/remote-access/tailscale',
                'docs/remote-access/reverse-proxy',
                'docs/remote-access/cloudflare-tunnel',
                'docs/remote-access/ngrok',
              ],
            },
            'docs/docker',
            'docs/verify-downloads',
          ],
        },
        {
          label: 'Reference',
          items: ['docs/configuration', 'docs/cli', 'docs/troubleshooting'],
        },
      ],
    }),
  ],
});
