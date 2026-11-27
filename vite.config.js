import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const CLOUDFLARE_WEB_ANALYTICS_TOKEN = '086bb208a9b94164a228bd911b4823a5';
const CLOUDFLARE_WEB_ANALYTICS_SCRIPT_URL = 'https://static.cloudflareinsights.com/beacon.min.js';

function cloudflareWebAnalyticsPlugin(analyticsToken) {
  return {
    name: 'cloudflare-web-analytics',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          attrs: {
            type: 'module',
            src: CLOUDFLARE_WEB_ANALYTICS_SCRIPT_URL,
            'data-cf-beacon': JSON.stringify({ token: analyticsToken }),
          },
          injectTo: 'body',
        },
      ];
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), cloudflareWebAnalyticsPlugin(CLOUDFLARE_WEB_ANALYTICS_TOKEN)],
});
