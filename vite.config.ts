import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// base: './' — относительные пути. Сайт откроется и на подпути GitHub Pages
// (https://user.github.io/repo/), и в корне любого хостинга (Timeweb, Beget, Reg.ru).
// Режим "singlefile" (npm run build:preview) собирает всё в один index.html — только для превью.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'singlefile' ? [react(), viteSingleFile()] : [react()],
  build: {
    outDir: mode === 'singlefile' ? 'dist-preview' : 'dist',
    assetsInlineLimit: mode === 'singlefile' ? 100_000_000 : 4096,
  },
}))
