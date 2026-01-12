import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  base: './', // For GitHub Pages - use relative paths
  /// @ts-expect-error - test config is from vitest
  test: {
    globals: true,
    environment: 'node',
  },
})
