// Testes de navegador (Playwright). Usam o Chrome instalado no computador, sem baixar navegadores.
// Rode com: npm run test:e2e
const { defineConfig } = require('@playwright/test');

const porta = 8787;

module.exports = defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${porta}`,
    channel: 'chrome',
    headless: true,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npx expo export --platform web --output-dir e2e-build && node e2e/servir.js e2e-build',
    url: `http://localhost:${porta}`,
    reuseExistingServer: true,
    timeout: 300_000,
  },
});
