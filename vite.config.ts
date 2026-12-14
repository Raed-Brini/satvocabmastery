import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

const PROD_ORIGIN = 'https://wordhone.com';

// Until wordhone.com is live, point the link-preview tags (og:image, og:url, twitter:image)
// at the site's real address so shared links show the preview image. Canonical and
// structured data keep the wordhone.com address.
function linkPreviewOrigin(origin: string | undefined): Plugin {
  return {
    name: 'link-preview-origin',
    transformIndexHtml(html) {
      if (!origin || origin === PROD_ORIGIN) return html;
      return html.replace(
        /(<meta\s+(?:property="og:(?:image|image:secure_url|url)"|name="twitter:image")\s+content=")https:\/\/wordhone\.com/g,
        `$1${origin}`,
      );
    },
  };
}

export default defineConfig(() => {
  const base =
    process.env.VITE_BASE_PATH ||
    (process.env.GITHUB_ACTIONS === 'true' ? '/satvocabmastery/' : '/');

  const siteOrigin =
    process.env.VITE_SITE_URL ||
    (base === '/satvocabmastery/'
      ? 'https://sat-vocab-mastery.github.io/satvocabmastery'
      : undefined);

  return {
    base,
    plugins: [react(), tailwindcss(), linkPreviewOrigin(siteOrigin)],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rolldownOptions: {
        input: {
          main: path.resolve(import.meta.dirname, 'index.html'),
          reset: path.resolve(import.meta.dirname, 'reset.html'),
        },
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'react-vendor',
                test: /node_modules\/(react|react-dom|scheduler)\//,
              },
              {
                name: 'firebase-auth',
                test: /node_modules\/(@?firebase\/auth)/,
              },
              {
                name: 'firebase-firestore',
                test: /node_modules\/(@?firebase\/firestore)/,
              },
              {
                name: 'firebase-core',
                test: /node_modules\/(@?firebase)\//,
              },
              {
                name: 'icons-vendor',
                test: /node_modules\/lucide-react\//,
              },
              {
                name: 'vocab-data',
                test: /src\/data\/vocabList\.ts$/,
              },
            ],
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
