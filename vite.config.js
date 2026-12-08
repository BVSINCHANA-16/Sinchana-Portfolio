import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Base path './' makes it work cleanly on both Netlify and GitHub Pages
  base: './',
});
