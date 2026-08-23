import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT for GitHub Pages: base must match your repo name exactly.
// e.g. if your repo is github.com/yourname/ishit-tyagi-portfolio
// then base should be '/ishit-tyagi-portfolio/'
export default defineConfig({
  plugins: [react()],
  base: '/ishit-tyagi-portfolio/',
})
