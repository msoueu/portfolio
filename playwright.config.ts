import { defineConfig } from '@playwright/test';

// Local: Edge instalado (sem baixar navegador). CI: Chromium do Playwright.
// Reaproveita o next dev se já estiver em :3000; senão exporta (out/) e serve estático, como no Pages (ADR 008).
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '**/*.e2e.ts',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: process.env.BASE ?? 'http://localhost:3000',
    channel: process.env.CI ? undefined : 'msedge',
    headless: true,
    locale: 'pt-BR',
    timezoneId: 'America/Maceio',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'celular', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: 'computador', use: { viewport: { width: 1440, height: 900 } } },
  ],
  // SEM_SERVIDOR=1: o servidor já está no ar (smoke do CI em /portfolio, ou o site publicado)
  webServer: process.env.SEM_SERVIDOR ? undefined : {
    command: 'npm run build && npm run start',
    url: process.env.BASE ?? 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // Os testes cobrem todos os cases, inclusive os que ainda aguardam autorização (guardrail 25)
    env: { MOSTRAR_RASCUNHOS: '1' },
  },
});
