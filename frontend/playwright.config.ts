import { defineConfig } from '@playwright/test'

const port = Number(process.env.E2E_PORT ?? 5173)
const url = `http://localhost:${port}`

export default defineConfig({
  testDir: './e2e',
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  use: { baseURL: url },
  webServer: { command: `npx vite --port ${port} --strictPort`, url, reuseExistingServer: true },
})
