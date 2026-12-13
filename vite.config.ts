import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  const base =
    process.env.VITE_BASE_PATH ||
    (process.env.GITHUB_ACTIONS === 'true' ? '/satvocabmastery/' : '/');

  return {
    base,
    plugins: [react(), tailwindcss()],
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
                name: 'charts-vendor',
                test: /node_modules\/(recharts|d3-.*|victory-vendor)\//,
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

