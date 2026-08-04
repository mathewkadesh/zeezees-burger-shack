import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages project sites are served from /<repo-name>/ — only apply
  // that during production builds so local dev still runs at the root.
  base: command === 'build' ? '/zeezees-burger-shack/' : '/',
  plugins: [react(), tailwindcss()],
}))
