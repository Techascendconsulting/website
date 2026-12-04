import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { publicPages } from './build/public-pages';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const { SITE_BASE, SITE_ORIGIN } = loadEnv(mode, '.', 'SITE_');
  // Hostinger can build for the domain root. GitHub Pages uses the project path.
  const base = SITE_BASE || '/website/';
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base)) {
    throw new Error('SITE_BASE must be an absolute path ending in a slash.');
  }

  return {
    plugins: [react(), publicPages({ base, origin: SITE_ORIGIN })],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    // Keep the browser targets used by Vite 5 after moving to Vite 7.
    build: { target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'] },
    base,
  };
});
