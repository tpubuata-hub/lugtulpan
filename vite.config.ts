import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// three.js / R3F are only reached through the lazily imported Tulip3DViewer,
// so they land in their own async chunk and are fetched when the 3D view opens.
export default defineConfig(({ mode }) => ({
  // GitHub Pages serves the site from /<repo>/ — set BASE_PATH in CI; '/' locally
  base: process.env.BASE_PATH || '/',
  plugins: [react(), {
    name: 'production-security',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'";
        let out = html.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="' + csp + '" />');
        if (mode === 'demo') {
          out = out.replace('<title>', '<meta name="robots" content="noindex,nofollow" />\n    <title>Демонстрация — ');
          out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
          out = out.replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript><p>Демонстрационная версия. Включите JavaScript для просмотра.</p></noscript>');
        }
        return out;
      }
    }
  }],
  build: { chunkSizeWarningLimit: 1200 },
}));
