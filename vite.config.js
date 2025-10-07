import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  theme: {
    extends: {
      colors: {
        primary: '#181A2A',
        secondary: '#4B6BFB',
        light: '#E8E8EA',

      }
    }
  }
})
