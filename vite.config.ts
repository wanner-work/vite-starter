import tailwindcss from '@tailwindcss/vite'
import { redact } from '@tanstack/redact/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: { port: 5173, strictPort: true },
  preview: { port: 5173, strictPort: true },
  plugins: [
    tanstackRouter({
      target: 'react',
      routesDirectory: './client/routes',
      generatedRouteTree: './client/routeTree.gen.ts',
      autoCodeSplitting: true
    }),
    tailwindcss(),
    react({ compiler: true }),
    redact(),
    nitro({ serverDir: './server' })
  ]
})
