import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages に置くときは base を '/<リポジトリ名>/' に変えるだけ。
// ローカル確認・そのまま置く場合は '/' のまま。
// マルチページ構成: 本体 (index.html) とスタッフ専用ページ (staff-repi/index.html)。
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        staff: 'staff-repi/index.html',
      },
    },
  },
})
