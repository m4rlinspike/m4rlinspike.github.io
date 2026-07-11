import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [
    nodePolyfills(),
    react()
  ],
  server: {
    watch: {
      include: ['src/**', 'content/**', 'index.html']
    }
  }
})
