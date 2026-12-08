import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages に置くときは base を '/<リポジトリ名>/' に変えるだけ。
// ローカル確認・そのまま置く場合は '/' のまま。
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
