import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import leetcodeHandler from './api/leetcode.js'
import githubHandler from './api/github.js'

function localApiPlugin() {
  return {
    name: 'local-telemetry-api',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', (req, res, next) => {
        if (req.method !== 'GET') return next()
        leetcodeHandler(req, res).catch(next)
      })
      server.middlewares.use('/api/github', (req, res, next) => {
        if (req.method !== 'GET') return next()
        githubHandler(req, res).catch(next)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
})
