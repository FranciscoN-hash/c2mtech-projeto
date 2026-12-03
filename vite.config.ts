// Antryon - Identificacao: configuracao de compilacao e aliases do Vite.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    watch: {
      ignored: ['**/Antryon img/**', '**/node_modules/**', '**/dist/**'],
    },
  },
  resolve: {
    // Espelha o alias declarado em tsconfig.json ("@/*": ["src/*"]).
    // Sem isso, o TypeScript aceita `import x from '@/...'` na checagem
    // de tipos, mas o Vite não sabe resolver o caminho em runtime.
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
});
