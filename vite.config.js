import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  base: '/bendingrealitylab/',

  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        realitybender: 'realitybender/index.html',
      },
    },
  },
})