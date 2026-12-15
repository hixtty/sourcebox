import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '..', '')
  const adminPath = (env.ADMIN_PATH ?? process.env.ADMIN_PATH ?? '').replace(/^\/+|\/+$/g, '')
  const apiBase = adminPath ? `/${adminPath}` : ''
  const backendPort = env.PORT || process.env.PORT || '8080'
  const proxyTarget = `http://127.0.0.1:${backendPort}`

  return {
    plugins: [vue()],
    server: {
      port: 5173,
      proxy: {
        '/api': { target: proxyTarget, rewrite: (path) => `${apiBase}${path}` },
        '/health': proxyTarget,
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  }
})

