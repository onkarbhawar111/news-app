import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://newsapi.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/news/, '/v2/top-headlines'),
        // Appends your API key to every request
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            const url = new URL('https://newsapi.org' + proxyReq.path);
            url.searchParams.set('apiKey', 'e2c9cb87e5854849a3b4bc8f391e8faf');
            url.searchParams.set('country', 'us');
            proxyReq.path = url.pathname + url.search;
          });
        }
      }
    }
  }
})