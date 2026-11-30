import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { API_PROXY_TARGET = 'http://127.0.0.1:8000' } = loadEnv(mode, '.', 'API_PROXY_TARGET')
  const proxy = {
    '^/api/': {
      target: API_PROXY_TARGET,
      changeOrigin: true,
      rewrite: (path) => path.slice('/api'.length),
    },
  }

  return {
    plugins: [react()],
    server: { proxy },
    preview: { proxy },
  }
})
