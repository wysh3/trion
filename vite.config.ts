import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteStaticCopy } from 'vite-plugin-static-copy'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        {
          src: 'public/manifest.json',
          dest: '.',
        },
        {
          src: 'public/icons',
          dest: '.',
        },
        {
          src: 'src/sidepanel/index.html',
          dest: 'sidepanel',
        },
      ],
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        background: 'src/background/index.ts',
      },
      output: {
        entryFileNames: 'background/index.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
      },
    },
    outDir: 'dist',
  },
})