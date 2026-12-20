import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // Content edits should not invalidate the browser's cached React runtime.
  build: isSsrBuild ? {} : {
    rollupOptions: {
      output: { manualChunks: { react: ['react', 'react-dom/client'] } },
    },
  },
  server: {
    host: '127.0.0.1',
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/work/**',
        '**/attachments/**',
        '**/library-files/**',
        '**/scratch/**',
        '**/shared/**',
      ],
    },
  },
}))
