import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// @ts-ignore: Vite config runs in Node.js, these imports are valid
import { fileURLToPath } from 'url';
// @ts-ignore: Vite config runs in Node.js, these imports are valid
import { dirname, resolve } from 'path';

// @ts-ignore: Vite config runs in Node.js, import.meta.url is valid
const __dirname = dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  // ...existing code...
})
