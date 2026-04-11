import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: false,
  build: {
    assetsInlineLimit: 0,
  }
})
