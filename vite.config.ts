// vite.config.ts

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import monacoEditorPlugin from 'vite-plugin-monaco-editor';

export default defineConfig(({ mode }) => {
  let plugins = [react()];
  if (mode === 'production') {
    plugins.push(
      (monacoEditorPlugin as any).default({
        languageWorkers: ['json'],
      })
    );
  }
  const isProduction = mode === 'production';
  return {
    build: {
      // Use 'terser' for production, 'esbuild' for development
      minify: isProduction ? 'terser' : 'esbuild',
      sourcemap: !isProduction,
      terserOptions: isProduction
        ? {
          compress: {
            // Removes console.log statements from the production build
              drop_console: true,
          },
        }
        : undefined,
    },
    plugins: plugins,
    base: './', // Ensures assets are referenced relatively
    server: {
      strictPort: true,
      port: parseInt(process.env.PORT || '5173'),
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp',
      },
    },
    preview: { // Also configure for the preview server (npm run preview)
      strictPort: true,
      port: parseInt(process.env.PORT || '5173'),
      headers: {
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp',
      },
    },
    // Optional: If you encounter issues with dependencies related to SharedArrayBuffer
    // during Vite's optimization step, you might need to adjust esbuild options
    // or exclude specific problematic dependencies. For many cases, the headers alone are sufficient.
    /*
      optimizeDeps: {
      esbuildOptions: {
      target: 'esnext' // Helps ensure modern JS features are preserved
      }
      }
    */
  }
});
