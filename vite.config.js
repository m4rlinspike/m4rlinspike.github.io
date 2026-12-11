import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  server: {
    watch: {
      include: ['src/**', 'content/**', 'public/**', 'index.html']
    }
  }
})
