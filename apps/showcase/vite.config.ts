import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@ore-widget/react/styles.css': resolve(__dirname, '../../packages/ore-widget/src/styles/index.css'),
      '@ore-widget/react': resolve(__dirname, '../../packages/ore-widget/src/index.ts'),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
});
