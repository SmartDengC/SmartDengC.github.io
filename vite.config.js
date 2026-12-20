import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const fromRoot = path => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue()],
  build: isSsrBuild ? {} : {
    rolldownOptions: {
      input: [fromRoot('./index.html'), fromRoot('./chat.html')],
    },
  },
}))
