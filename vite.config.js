import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project sites, set VITE_BASE env or default '/'.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()]
})
