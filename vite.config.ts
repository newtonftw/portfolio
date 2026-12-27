import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: ['es2020', 'safari14'],
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        flex: resolve(__dirname, 'flex/index.html'),
        localgrocer: resolve(__dirname, 'localgrocer/index.html'),
        firstshow: resolve(__dirname, 'firstshow/index.html'),
        healthease: resolve(__dirname, 'healthease/index.html'),
        tokimoki: resolve(__dirname, 'tokimoki/index.html'),
        format: resolve(__dirname, 'format/index.html'),
        eatin: resolve(__dirname, 'eatin/index.html'),
      },
    },
  },
})