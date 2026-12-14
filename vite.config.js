import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// 部署到 GitHub Pages 项目仓库：https://213-ttt.github.io/assignment5/
export default defineConfig({
  base: '/assignment5/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        resume: resolve(__dirname, 'index01.html'),
        works: resolve(__dirname, 'index02.html'),
        about: resolve(__dirname, 'index03.html'),
      },
    },
  },
});
