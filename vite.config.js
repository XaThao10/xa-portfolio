import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Listen on all addresses (like Create React App did), so both
    // http://localhost:3000 and http://127.0.0.1:3000 work.
    host: true,
    open: true,
  },
  build: {
    // Keep the same output folder Create React App used, so deploys keep working.
    outDir: 'build',
  },
  css: {
    preprocessorOptions: {
      scss: {
        // loaders.css still uses Sass @import internally; hide warnings from node_modules.
        quietDeps: true,
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
