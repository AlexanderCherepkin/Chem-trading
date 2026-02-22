import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5174,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async', 'react/jsx-runtime'],
          motion: ['framer-motion'], // Split framer-motion from ui
          icons: ['lucide-react'],    // Split icons from ui
          charts: ['recharts'],
          db: ['@supabase/supabase-js'],
          i18n: ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
          form: ['react-hook-form', '@hookform/resolvers', 'zod'],
          webgl: ['three', 'react-globe.gl'],
          maps: ['leaflet', 'react-leaflet']
        },
      },
    },
  },
});
