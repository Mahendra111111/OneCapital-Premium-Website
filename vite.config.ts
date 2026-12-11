import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    // Context-mode / agent session files rewrite often; watching them forces full page reloads
    // that abort in-flight mfnav fetches and leave tables stuck on "Loading…".
    watch: {
      ignored: [
        '**/.github/context-mode/**',
        '**/agent-transcripts/**',
        '**/agent-tools/**',
        '**/.cursor/**',
      ],
    },
    proxy: {
      '/mfnav-api': {
        target: 'https://mfnav.in',
        changeOrigin: true,
        secure: true,
        timeout: 60_000,
        proxyTimeout: 60_000,
        rewrite: (requestPath) => requestPath.replace(/^\/mfnav-api/, ''),
      },
    },
  },
});
