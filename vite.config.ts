import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { publicPages } from './build/public-pages';

const base = '/website/';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), publicPages({ base, origin: loadEnv(mode, '.', 'SITE_').SITE_ORIGIN })],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  // Set base to repository name for GitHub Pages project site
  base,
}));
