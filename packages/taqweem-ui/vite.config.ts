import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Library build. fonts.css is deliberately outside this graph: library mode
// would inline every font as base64. scripts/finish-css.mjs adds it afterwards.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'taqweem.js' : 'taqweem.cjs'),
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: { banner: "'use client';" },
    },
    sourcemap: true,
  },
});
