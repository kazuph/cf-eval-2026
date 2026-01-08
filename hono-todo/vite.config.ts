import { defineConfig } from 'vite'
import devServer from '@hono/vite-dev-server'
import ssrBuild from 'vite-ssr-components/plugin'

export default defineConfig(({ mode }) => {
  if (mode === 'client') {
    return {
      server: {
        port: 25174,
      },
      build: {
        rollupOptions: {
          input: ['./src/client.tsx'],
          output: { dir: './dist/static', entryFileNames: '[name].js' },
        },
      },
    }
  }
  return {
    server: {
      port: 25174,
    },
    plugins: [
      devServer({ entry: 'src/index.tsx' }),
      ssrBuild(),
    ],
    build: {
      emptyOutDir: false,
      target: 'esnext',
      ssr: 'src/index.tsx',
      rollupOptions: {
        output: {
          entryFileNames: '_worker.js',
          dir: 'dist',
          format: 'esm',
        }
      }
    }
  }
})
